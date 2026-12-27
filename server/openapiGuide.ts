/**
 * The "how do I call this API from a script" page, shown on top of the OpenAPI
 * docs. Built from the environment so the URLs and the client id are real.
 */
export function m2mGuide(env: NodeJS.ProcessEnv = process.env): string {
  const issuer = env.OIDC_ISSUER?.replace(/\/?$/, "/");
  const tokenUrl = issuer
    ? new URL("../token/", issuer).href
    : "https://<authentik>/application/o/token/";
  const clientId = env.OIDC_CLIENT_ID || "<client_id>";
  const appUrl = (env.APP_URL || "https://<integra>").replace(/\/$/, "");

  return `## Autenticação máquina a máquina (M2M)

Scripts e serviços não têm navegador: eles pedem um token ao Authentik (fluxo
OAuth2 \`client_credentials\`) e o enviam em \`Authorization: Bearer <token>\`.

### 1. Criar a identidade da máquina (uma vez, no Authentik)

1. **Directory → Users → New Service Account**. Uma por máquina.
2. Coloque a conta em um grupo liberado na aplicação **Integra SSO**.
3. **Directory → Tokens and App passwords → Create**, com *Intent* **App password**
   para essa conta, e copie a chave.

### 2. Pedir o token

O Authentik aceita a conta de serviço e o app password neste fluxo, sem o
client secret da aplicação.

\`\`\`bash
TOKEN=$(curl -s ${tokenUrl} \\
  -d grant_type=client_credentials \\
  -d client_id=${clientId} \\
  -d username=<conta-de-servico> \\
  -d password=<app-password> \\
  -d "scope=openid profile" | jq -r .access_token)
\`\`\`

O escopo \`profile\` é obrigatório: sem ele o token não traz o nome do usuário.

### 3. Chamar a API

\`\`\`bash
curl -H "Authorization: Bearer $TOKEN" ${appUrl}/api/me
\`\`\`

A conta nasce **sem permissão nenhuma**. A primeira chamada a registra no
Integra; depois libere as rotas e os recursos dela na tela **Permissões**.

### Respostas e validade

- \`401\`: token ausente, expirado, de outra aplicação ou sem o escopo \`profile\`.
- \`403\`: a conta não tem permissão para a rota ou o recurso.
- O token dura o *Access token validity* do provider (1 hora por padrão). Peça
  outro quando expirar; não há refresh token.
- Desativar a conta impede novos tokens; um já emitido vale até expirar.`;
}
