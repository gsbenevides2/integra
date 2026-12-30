# Read-only views of the host, piped to `python3 - <view> <base64 JSON args>`
# over SSH. Needs no root and nothing installed on the server.
import base64
import glob
import json
import os
import re
import subprocess
import sys
import time


def sh(argv, env=None):
    try:
        return subprocess.run(argv, capture_output=True, text=True, env=env, timeout=30).stdout
    except (OSError, subprocess.TimeoutExpired):
        return ""


def sh_json(argv, fallback, env=None):
    try:
        return json.loads(sh(argv, env) or "")
    except ValueError:
        return fallback


def cat(path):
    try:
        with open(path) as file:
            return file.read().strip()
    except OSError:
        return ""


def pairs(output, separator="="):
    return dict(line.split(separator, 1) for line in output.splitlines() if separator in line)


def cpu_times():
    fields = [int(x) for x in cat("/proc/stat").split("\n")[0].split()[1:]]
    return sum(fields), fields[3] + fields[4]


def meminfo():
    values = {k: int(v.split()[0]) * 1024 for k, v in pairs(cat("/proc/meminfo"), ":").items()}
    return {
        "total": values.get("MemTotal", 0),
        "available": values.get("MemAvailable", 0),
        "swapTotal": values.get("SwapTotal", 0),
        "swapFree": values.get("SwapFree", 0),
    }


def temperature():
    readings = [int(cat(p) or 0) for p in glob.glob("/sys/class/thermal/thermal_zone*/temp")]
    return round(max(readings) / 1000) if readings else None


def net_counters():
    rows = []
    for line in cat("/proc/net/dev").splitlines()[2:]:
        name, data = line.split(":", 1)
        values = data.split()
        rows.append({"name": name.strip(), "rx": int(values[0]), "tx": int(values[8])})
    return rows


def disk_counters():
    rows = []
    for line in cat("/proc/diskstats").splitlines():
        f = line.split()
        # whole disks only, partitions would be counted twice
        if re.fullmatch(r"sd[a-z]+|nvme\d+n\d+|vd[a-z]+", f[2]):
            rows.append({"name": f[2], "read": int(f[5]) * 512, "written": int(f[9]) * 512})
    return rows


def top_services():
    """Memory and IO per unit, from the cgroup accounting systemd already does."""
    out = sh(["systemctl", "show", "*.service", "-p", "Id,MemoryCurrent,IOReadBytes,IOWriteBytes"])
    rows = []
    for block in out.split("\n\n"):
        unit = pairs(block)
        number = lambda key: int(unit[key]) if unit.get(key, "").isdigit() and len(unit[key]) < 19 else 0
        rows.append({"unit": unit.get("Id", ""), "memory": number("MemoryCurrent"),
                     "read": number("IOReadBytes"), "written": number("IOWriteBytes")})
    top = lambda key: sorted([r for r in rows if r[key]], key=lambda r: -r[key])[:5]
    return {"memory": top("memory"), "io": sorted([r for r in rows if r["read"] + r["written"]], key=lambda r: -(r["read"] + r["written"]))[:5]}


def filesystems():
    rows = []
    for fs in sh_json(["findmnt", "-J", "-b", "--real", "--list", "-o", "TARGET,SOURCE,FSTYPE,SIZE,USED,AVAIL"], {}).get("filesystems", []):
        if fs["fstype"] not in ("overlay", "squashfs", "nsfs"):
            rows.append(fs)
    return rows


def overview(_args):
    total, idle = cpu_times()
    time.sleep(0.5)
    total2, idle2 = cpu_times()
    system = pairs(cat("/etc/os-release"))
    clock = pairs(sh(["timedatectl", "show"]))
    failed = sh(["systemctl", "list-units", "--state=failed", "--plain", "--no-legend"]).split("\n")
    upgradable = [l for l in sh(["apt", "list", "--upgradable"]).splitlines() if "/" in l]
    dmi = lambda name: cat("/sys/class/dmi/id/" + name)
    return {
        "hostname": os.uname().nodename,
        "os": system.get("PRETTY_NAME", "").strip('"'),
        "failedUnits": [l.split()[0] for l in failed if l.strip()],
        "updates": len(upgradable),
        "lastLogins": [l for l in sh(["last", "-n", "5", "-F", "-w"]).splitlines() if l and not l.startswith("wtmp")],
        "cpu": {"percent": round(100 * (1 - (idle2 - idle) / max(total2 - total, 1))), "cores": os.cpu_count(),
                "load": list(os.getloadavg()), "temperature": temperature()},
        "memory": meminfo(),
        "uptimeSeconds": int(float(cat("/proc/uptime").split()[0] or 0)),
        "model": f"{dmi('sys_vendor')} {dmi('product_name')}".strip(),
        "assetTag": dmi("chassis_asset_tag"),
        "machineId": cat("/etc/machine-id"),
        "time": {"iso": time.strftime("%Y-%m-%dT%H:%M:%S%z"), "timezone": clock.get("Timezone", ""),
                 "ntp": clock.get("NTP") == "yes"},
        "fingerprints": [sh(["ssh-keygen", "-lf", p]).strip() for p in sorted(glob.glob("/etc/ssh/ssh_host_*_key.pub"))],
        "filesystems": filesystems(),
        "network": net_counters(),
        "disks": disk_counters(),
        "services": top_services(),
    }


def hardware(_args):
    dmi = lambda name: cat("/sys/class/dmi/id/" + name)
    model = re.search(r"model name\s*:\s*(.+)", cat("/proc/cpuinfo"))
    pci = []
    for block in sh(["lspci", "-vmm", "-D"]).split("\n\n"):
        item = pairs(block, ":\t")
        if item:
            pci.append({"class": item.get("Class", ""), "model": item.get("Device", ""),
                        "vendor": item.get("Vendor", ""), "slot": item.get("Slot", "")})
    return {"name": dmi("product_name"), "version": dmi("product_version"), "vendor": dmi("sys_vendor"),
            "chassis": dmi("chassis_type"), "biosVendor": dmi("bios_vendor"), "biosVersion": dmi("bios_version"),
            "biosDate": dmi("bios_date"), "cpu": model[1] if model else "", "cores": os.cpu_count(), "pci": pci}


def logs(args):
    argv = ["journalctl", "-o", "json", "--no-pager", "-n", "300"]
    if args.get("cursor"):
        argv.append("--after-cursor=" + args["cursor"])
    for key, option in (("since", "--since="), ("priority", "-p"), ("identifier", "-t"), ("unit", "-u"), ("search", "--grep=")):
        if args.get(key):
            argv.append(option + args[key])
    entries = []
    for line in sh(argv).splitlines():
        try:
            entry = json.loads(line)
        except ValueError:
            continue
        # binary fields come as byte arrays; nobody can read them anyway
        entries.append({k: v for k, v in entry.items() if isinstance(v, str)})
    # oldest first, so the client's cursor is the last entry; --grep makes journalctl answer newest first
    stamp = lambda entry: int(entry.get("__REALTIME_TIMESTAMP", 0))
    if entries and stamp(entries[0]) > stamp(entries[-1]):
        entries.reverse()
    identifiers = sh(["journalctl", "--field=SYSLOG_IDENTIFIER", "--no-pager"]).split()
    return {"entries": entries, "identifiers": sorted(identifiers)}


def scope_of(args):
    if args.get("scope") != "user":
        return ["systemctl"], None
    return ["systemctl", "--user"], {**os.environ, "XDG_RUNTIME_DIR": f"/run/user/{os.getuid()}"}


def units(args):
    systemctl, env = scope_of(args)
    kind = args.get("type", "service")
    files = {u["unit_file"]: u["state"] for u in sh_json([*systemctl, "list-unit-files", "--type=" + kind, "-o", "json"], [], env)}
    rows = {u["unit"]: u for u in sh_json([*systemctl, "list-units", "--all", "--type=" + kind, "-o", "json"], [], env)}
    for name in files:
        if name not in rows and "@." not in name:
            rows[name] = {"unit": name, "active": "inactive", "sub": "dead", "description": ""}
    for name, row in rows.items():
        row["enabled"] = files.get(name, "")
    if kind == "timer":
        for timer in sh_json([*systemctl, "list-timers", "--all", "-o", "json"], [], env):
            row = rows.get(timer.get("unit"))
            if row:
                row["next"] = (timer.get("next") or 0) // 1000 or None
                row["last"] = (timer.get("last") or 0) // 1000 or None
    return {"units": sorted(rows.values(), key=lambda u: (u["active"] != "failed", u["unit"]))}


def unit(args):
    systemctl, env = scope_of(args)
    keys = "Id,Description,ActiveState,SubState,UnitFileState,FragmentPath,Requires,Wants,After,Before,Conflicts,TriggeredBy,Triggers"
    journal = ["journalctl", "--user-unit" if args.get("scope") == "user" else "-u", args["name"], "-n", "50", "--no-pager"]
    return {"properties": pairs(sh([*systemctl, "show", "-p", keys, "--", args["name"]], env)),
            "log": sh(journal).splitlines()}


def storage(_args):
    columns = "NAME,PATH,TYPE,SIZE,FSTYPE,MOUNTPOINT,FSUSED,MODEL,SERIAL,VENDOR,REV,WWN,PTTYPE"
    return {"devices": sh_json(["lsblk", "-J", "-b", "-o", columns], {}).get("blockdevices", []),
            "disks": disk_counters()}


def network(_args):
    states = {}
    for line in sh(["nmcli", "-t", "-f", "DEVICE,STATE,CONNECTION", "device"]).splitlines():
        device, state, connection = (line.split(":", 2) + ["", ""])[:3]
        states[device] = {"state": state, "connection": connection}
    interfaces = []
    for link in sh_json(["ip", "-j", "-d", "addr"], []):
        name = link["ifname"]
        addresses = lambda family: [f"{a['local']}/{a['prefixlen']}" for a in link.get("addr_info", []) if a["family"] == family]
        known = states.get(name, {})
        interfaces.append({
            "name": name, "mac": link.get("address", ""), "mtu": link.get("mtu"), "up": "UP" in link.get("flags", []),
            "carrier": "LOWER_UP" in link.get("flags", []), "ipv4": addresses("inet"), "ipv6": addresses("inet6"),
            "master": link.get("master", ""), "kind": link.get("linkinfo", {}).get("info_kind", ""),
            "managed": known.get("state", "unmanaged") != "unmanaged", "connection": known.get("connection", ""),
        })
    return {"interfaces": interfaces, "counters": net_counters()}


def accounts(_args):
    shells = cat("/etc/shells").split()
    groups = []
    for line in sh(["getent", "group"]).splitlines():
        name, _, gid, members = line.split(":")
        groups.append({"name": name, "gid": int(gid), "members": [m for m in members.split(",") if m]})
    users = []
    for line in sh(["getent", "passwd"]).splitlines():
        name, _, uid, gid, gecos, home, shell = line.split(":")
        if int(uid) == 0 or 1000 <= int(uid) < 60000:
            last = sh(["last", "-n", "1", "-F", "-w", name]).splitlines()
            users.append({"name": name, "uid": int(uid), "fullName": gecos.split(",")[0], "home": home, "shell": shell,
                          "lastActivity": last[0] if last and last[0].startswith(name) else "",
                          "groups": [g["name"] for g in groups if name in g["members"] or g["gid"] == int(gid)]})
    return {"users": users, "groups": groups, "shells": shells}


def account(args):
    logins = sh(["last", "-n", "30", "-F", "-w", args["name"]]).splitlines()
    return {"logins": [l for l in logins if l.startswith(args["name"])]}


def updates(_args):
    packages = []
    for line in sh(["apt", "list", "--upgradable"]).splitlines():
        match = re.match(r"([^/]+)/\S+ (\S+) \S+ \[upgradable from: (\S+)\]", line)
        if match:
            packages.append({"name": match[1], "version": match[2], "current": match[3]})
    return {"packages": packages, "log": sh(["journalctl", "-u", "integra-upgrade", "-n", "50", "--no-pager"]).splitlines()}


VIEWS = {f.__name__: f for f in (overview, hardware, logs, units, unit, storage, network, accounts, account, updates)}

if __name__ == "__main__":
    arguments = json.loads(base64.b64decode(sys.argv[2])) if len(sys.argv) > 2 else {}
    print(json.dumps(VIEWS[sys.argv[1]](arguments)))
