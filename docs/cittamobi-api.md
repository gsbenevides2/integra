# CittaMobi (br.com.cittabus) — Mapa da API

App: **CittaMobi** · pacote `br.com.cittabus` · Flutter (`br.com.cittati.cittamobi_flutter`)
Versão 7.2.166 (build 922) · Dart 3.11.5 · targetSdk 36
Código AOT em `libapp.so` · HTTP via **Dio** com interceptors

---

## 1. Hosts e papel

| Host | Papel | O que o `curl` revelou |
|---|---|---|
| `api.cittamobi.com.br` | API principal (transporte/clube/loja) | Tomcat 7.0.69; raiz em `200` (app web legado "cittamobiReceiver"); rotas reais **não** respondem direto (404) |
| `core.cittamobi.com.br` | Core Wallet / auth / pagamentos | **403** (sem corpo) p/ qualquer path — gateway/WAF que exige headers assinados |
| `recarga.cittamobi.com.br` | Bilhetagem / recarga (`/v0/*`, `/v1/*`) | Tomcat; mesmas rotas dão 404 direto |
| `campanha.cittamobi.com.br` | Campanhas / ads (`/ads/*`, `/push/*`) | Tomcat; 404 direto |
| `static.cittamobi.com.br` | Assets/estáticos | — |
| `premiacao-hml.cittamobi.com.br` | Homologação | — |

> **Conclusão importante:** os hosts Tomcat servem um painel web legado (admin), e os endpoints da API pública de transporte **não estão num prefixo trivial** nesses domínios. No código, a base dos endpoints de transporte é resolvida **dinamicamente** via `getEndpointsForSelection` / `set:selectionEndpoints` (constantes `BASE_URL_USER`, `BASE_URL_M3P`, `BASE_URL_TOPUP_*`), ou seja, **por cidade/agência** o app recebe o host+path de um serviço de configuração. Por isso `curl` direto não acha as rotas sem o fluxo real (captura bloqueada pelo PairIP).

---

## 2. Inventário de endpoints (extraído do `libapp.so`)

### Transporte (base dinâmica)
```
/route/
/route/search/abt-aproximacao
/search/q
/search/unified
/stop/
/stop/viewport/recommendation
/stops/viewport
/stops/service/v2/
/prediction/stop/
/agency/region/list
/alert/region/fetch/
/alert/tracker/save
/favorite/cards
/favorite/service/
/favorite/stop/
/faq/search/
/travelmode/restart
```

### Core Wallet / auth (`core.cittamobi.com.br`)
```
/corewallet/authorization
/corewallet/clientPocket
/corewallet/device/denied
/corewallet/globalPublicKey
/corewallet/mobile-recharge/session
/corewallet/product
/corewallet/transaction
/corewallet/transaction/confirm
/corewallet/transaction/list
/corewallet/transaction/type
/corewallet/transfer/activation
/corewallet/transfer/checkclient
/corewallet/transfer/generate
/v6/login                      # login (username/password -> refreshToken+accessToken)
/api/user-subscription/create
/api/user-subscription/check
```

### Recarga / bilhetagem (`recarga.cittamobi.com.br`)
```
/v0/comprarecarga
/v0/comprarticket
/v0/consultasaldo
/v0/consultatarifas
/v0/validarcartao
/v0/gateway
/v0/list/
/v0/data/
/v0/transaction/list/
/v1/disponivel
/v1/availableAgencies
```

### Campanha / ads (`campanha.cittamobi.com.br`)
```
/ads/campaign/banner/{clicked,print,viewed,viewability}/v0
/ads/campaign/inbox/{list,read,sync,delete,favorite,first-message,messages-queue,self-sended,received}/v2
/ads/campaign/list/v3
/ads/campaign/poi/{clicked,entry,exit,print}/v0
/ads/campaign/map-poi/{ids,viewport}
/ads/campaign/region-config/v0
/push/firebase/register
/push/firebase/register/action
```

### Clube / gamificação / loja
```
/api/club-banners/by-location
/api/club-buttons/
/api/club-shortcuts/by-location
/api/bonus/config
/game/store/categories
/game/store/products/category/
/game/store/products/item/
/game-wallet/
/giftcard/transaction/addcard
/purchase/store/item
```

### Suporte / chat / IA
```
/support/chat/fetch/history/
/support/chat/save/
/support/chat/save/message/read/
/support/chat/upload/file/
/api/ai_chat/...   (ai_chat_api.dart)
```

---

## 3. Parâmetros identificados

### Headers (interceptors Dio em `infrastructure/api/interceptors/*.dart`)
| Interceptor | Header/propósito |
|---|---|
| `app_headers_interceptor` / `app_http_headers_interceptor` / `basic_app_http_interceptor` | headers comuns do app (UA, Accept, etc.) |
| `cittamobi_core_interceptor` | headers específicos do Core Wallet |
| `channel_id` | `channelApiKey` — chave do canal de distribuição (padrão `cittamobi_default_channel`) |
| `agency_id_interceptor` | `agencyId` — agência/operadora selecionada (`use_auth_agency_id_key`) |
| `device_id_interceptor` | `deviceId` / `ctm_device_id` / `resettable_device_id` |
| `device_model_interceptor` | `deviceModel` |
| `refresh_token_interceptor` | refresh do token; header `Authorization: Bearer <accessToken>` |
| `app_image_headers_interceptor` | headers p/ imagens |

> Nome exato do header de canal presente no binário: `channelApiKey`. O regex de redação de logs confirma os segredos: `bearer`, `hmacauth`, `token`, `api-key`, `channelHash`, `sessionId`.

### Query params
```
stopId, serviceId, latitude, longitude, deviceId, id, itemId, date, type, subject, package, agencyIds
```
(Ex.: `/stops/viewport` usa `latitude/longitude` + janela `northeastLat`/…; `/prediction/stop/` usa `stopId`+`serviceId`; `/search/unified?query=`; `&deviceId=` para tracking.)

### Auth / assinatura
- Login em `/v6/login` (`username` + `password`) → `accessToken` + `refreshToken` (guardado em chave segura `cittamobi_refresh_token_`).
- Requests autenticadas: `Authorization: Bearer <accessToken>`; refresh automático via interceptor.
- Alguns endpoints assinados com HMAC (`pointycastle` `mac.hmac`/`sha256`): `hmacauth` + `timestamp` + `nonce` (campo `signature`).
- Chave pública da carteira: `GET /corewallet/globalPublicKey` (RSA, usada p/ criptografia do PIX/recarga).

---

## 4. Integrações de pagamento
- **Zoop** (`zoop.com.br`): débito em conta / carteira — texto de autorização BACEN embutido no binário.
- **M3P** (`BASE_URL_M3P`, `BASE_URL_M3P_JS`): serviços de top-up/bilhetagem.
- **PrimovaPay** (`primovapay.com.br`): pagamento por aproximação (ABT) — `ABTTransactionParams(apiKey: …)`, `primova_agency_id`.
- Ads/telemetria: AppLovin, Criteo, AdMob, Facebook, Outlogic, Firebase (Crashlytics/Analytics/Sessions).

---

## 5. O que ainda falta para fechar 100%
O contrato exato (host real por agência + valores dos headers assinados + corpos JSON) depende de **uma request real capturada**, que está bloqueada pela proteção PairIP (anti-tamper + license check) — limite que não vou contornar. Tudo o que é estático foi mapeado acima.

Fontes dos artefatos (workdir):
- `libapp.strings` — strings do Dart AOT
- `apktool_smali/` — dex decodificado (`com/pairip/*`, code de integração)
- `redirector/main.go` — redirector SNI→CONNECT (pronto p/ quando houver root)
- `mitm_log.py` — addon de log do mitmproxy
