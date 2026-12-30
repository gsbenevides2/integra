# Dashboard do servidor

`server/modules/server` (`/api/server`) e `public/dashboards/server-metrics`. Lê e administra a máquina de `SSH_DEFAULT_HOST`.

## Como funciona

| Parte | Onde | Root |
|-------|------|------|
| Leituras | `server/modules/server/host/read.py`, enviado por stdin a `python3` a cada consulta | não |
| Ações | `scripts/server/integra-admin`, instalado no host | sim |
| Unidades do usuário | `systemctl --user` | não |
| Terminal | shell SSH aberto; saída por Server-Sent Events, entrada por `POST` | não |

Cada ação é uma rota própria (`POST /api/server/actions/<nome>`), liberada separadamente em Permissões.

## Instalação no host (uma vez, e a cada mudança do script)

No servidor, com o repositório baixado:

```bash
sudo install -o root -g root -m 755 scripts/server/integra-admin /usr/local/sbin/integra-admin
```

Depois libere só esse arquivo no sudo, trocando `USUARIO` pelo valor de `SSH_DEFAULT_USERNAME`:

```bash
echo 'USUARIO ALL=(root) NOPASSWD: /usr/local/sbin/integra-admin' | sudo tee /etc/sudoers.d/integra-admin && sudo chmod 440 /etc/sudoers.d/integra-admin && sudo visudo -cf /etc/sudoers.d/integra-admin
```

Sem o script, as telas de leitura funcionam; ações, chaves SSH e logins que falharam respondem 503.

O host precisa de `python3`. Conforme a função usada: `pciutils`, `network-manager`, `nfs-common`, `mdadm`, `parted`, `cloud-guest-utils` (`growpart`) e os grupos `adm`/`systemd-journal` para ler o journal completo.

## O que o script recusa

Os argumentos chegam em JSON por stdin e são validados no script, sem shell. Além disso:

- não altera a conta usada pelo Integra, `root` (exceto ler) nem contas de sistema;
- não adiciona grupos que equivalem a root (`sudo`, `docker`, `lxd`, `disk`...) nem remove os de um administrador;
- não define senha, validade ou chave SSH de administrador;
- não para, desabilita ou mascara `ssh`, `docker`, `containerd`, `NetworkManager`, `systemd-*`, `cloudflared`, `traefik`;
- não formata, redimensiona ou apaga partição do disco que tem o sistema;
- monta só em `/mnt`, `/media` e `/srv`;
- não mexe na interface da rota padrão nem em interfaces virtuais (Docker, ZeroTier).

Timers criados pela tela rodam com o usuário do Integra, não como root.

Mudanças de rede voltam sozinhas em 60 s se não forem confirmadas. Excluir uma conexão é a exceção: não é desfeito.

## Limite da proteção

O usuário SSH do Integra continua podendo tudo o que ele já pode no host. Se ele está no grupo `docker`, isso equivale a root. O script restringe o que a **tela** consegue fazer, não isola a conta. O Terminal dá um shell completo desse usuário: libere suas rotas só para quem pode ter isso.

## Segredos e traces

- Senhas vão por stdin; `runSshCommand` grava `ssh.stdin` como `REDACTED`.
- A saída de leituras e ações é traçada como `REDACTED`.
- `RedactingSpanProcessor` apaga chaves `password`, o corpo do terminal e as respostas de logs, visão geral, contas, chaves e logins que falharam antes de o span sair do processo.
- Logs, chaves e terminal são mascarados no session replay (`data-o2-privacy`).
