import type { CameraPasswordInput, CameraUserInput, CameraUserUpdateInput } from "../model";
import { CameraDeviceService, redactSecrets } from "./devices";
import { type DvripClient, DvripError, MSG, RET_OK, sofiaHash } from "./dvrip";

export interface CameraGroup {
  Name: string;
  Memo: string;
  AuthorityList: string[];
}

export interface CameraUser {
  Name: string;
  Group: string;
  Memo: string;
  AuthorityList: string[];
  Reserved: boolean;
  Sharable: boolean;
}

/** A raw request (no "Name" tag matching the reply) that throws on a non-OK Ret: ModifyUser/DelUser/ModifyPassword all answer this way. */
async function checkedRequest(client: DvripClient, msgId: number, body: Record<string, unknown>, label: string) {
  const reply = await client.request(msgId, body);
  if (!RET_OK.has(reply.Ret as number)) throw new DvripError(`${label}: Ret ${reply.Ret}`, reply.Ret as number);
  return reply;
}

async function findGroup(client: DvripClient, name: string): Promise<CameraGroup> {
  const groups = await listGroupsOn(client);
  const group = groups.find((g) => g.Name === name);
  if (!group) throw new DvripError(`Grupo "${name}" não existe na câmera`);
  return group;
}

async function findUser(client: DvripClient, name: string): Promise<CameraUser> {
  const users = await listUsersOn(client);
  const user = users.find((u) => u.Name === name);
  if (!user) throw new DvripError(`Usuário "${name}" não existe na câmera`);
  return user;
}

const listGroupsOn = async (client: DvripClient) => ((await client.command(MSG.GROUPS, "Groups", undefined)).Groups as CameraGroup[] | undefined) ?? [];
const listUsersOn = async (client: DvripClient) => ((await client.command(MSG.USERS, "Users", undefined)).Users as CameraUser[] | undefined) ?? [];

/** The camera's user groups (name, memo, permissions). Read-only. */
export async function listGroups(id: string, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.users.listGroups", now, listGroupsOn);
}

/** The camera's users (name, group, permissions); no password is ever sent back by the camera. Read-only. */
export async function listUsers(id: string, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.users.list", now, async (client) => redactSecrets(await listUsersOn(client)) as CameraUser[]);
}

/**
 * WRITES to the camera: creates a user (msgId 1482) in the group given
 * (default "user", must already exist on the camera), with that group's
 * permissions. Only called from an explicit user action. Not exercised
 * against a real camera yet; test against one user on a spare account first.
 */
export async function addUser(id: string, input: CameraUserInput, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.users.add", now, async (client) => {
    const group = await findGroup(client, input.group ?? "user");
    await client.command(MSG.ADD_USER, "User", {
      AuthorityList: group.AuthorityList,
      Group: group.Name,
      Memo: input.memo ?? "",
      Name: input.name,
      Password: sofiaHash(input.password),
      Reserved: false,
      Sharable: input.sharable ?? true,
    });
    return { ok: true };
  });
}

/**
 * WRITES to the camera: updates a user's name, memo, group (msgId 1484,
 * picking up the new group's permissions) and/or sharable flag. Password is
 * not touched here; use changePassword. Only called from an explicit user
 * action. Not exercised against a real camera yet.
 */
export async function modifyUser(id: string, name: string, input: CameraUserUpdateInput, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.users.modify", now, async (client) => {
    const user = await findUser(client, name);
    const authorityList = input.group ? (await findGroup(client, input.group)).AuthorityList : user.AuthorityList;
    await checkedRequest(
      client,
      MSG.MODIFY_USER,
      {
        User: {
          AuthorityList: authorityList,
          Group: input.group ?? user.Group,
          Memo: input.memo ?? user.Memo,
          Name: input.newName ?? user.Name,
          Password: "",
          Reserved: user.Reserved,
          Sharable: input.sharable ?? user.Sharable,
        },
        UserName: name,
      },
      "ModifyUser",
    );
    return { ok: true };
  });
}

/**
 * WRITES to the camera: removes a user (msgId 1486). Only called from an
 * explicit user action, behind a confirmation. Not exercised against a real
 * camera yet.
 */
export async function deleteUser(id: string, name: string, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.users.delete", now, async (client) => {
    const user = await findUser(client, name);
    if (user.Reserved) throw new DvripError(`"${name}" é uma conta reservada da câmera e não pode ser removida`);
    await checkedRequest(client, MSG.DEL_USER, { Name: name }, "DelUser");
    return { ok: true };
  });
}

/**
 * WRITES to the camera: changes one user's password (msgId 1488), both
 * passwords sent as the Sofia hash. Integra never stores either password from
 * this call. Only called from an explicit user action.
 *
 * Not exercised against a real camera yet, and a known caveat applies on some
 * Xiongmai firmwares: the camera has been reported to answer Ret 100 (OK)
 * for this exact command on the admin account without the password actually
 * changing — so a success reply here is not a hard guarantee the new
 * password works; log in with it before relying on it.
 */
export async function changePassword(id: string, username: string, input: CameraPasswordInput, now = Date.now()) {
  return CameraDeviceService.session(id, "cameras.users.changePassword", now, async (client) => {
    await checkedRequest(
      client,
      MSG.MODIFY_PASSWORD,
      {
        EncryptType: "MD5",
        NewPassWord: sofiaHash(input.newPassword),
        PassWord: sofiaHash(input.oldPassword),
        UserName: username,
      },
      "ModifyPassword",
    );
    return { ok: true };
  });
}
