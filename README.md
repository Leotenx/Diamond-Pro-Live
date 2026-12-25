# DIAMOND PRO LIVE — pacote Render

App futurística de lives: feed Para Ti, histórias, amigos, entrada, perfil
verificado, câmara/Criar, live solo, batalhas, reuniões aberto/privado,
presentes em diamantes (1–9.999, leão 3D máximo), carteira e recarga.

**Tema (v17):** câmara normal vertical ecrã completo sem fundo desfocado nem escala digital; site adapta-se ao iPhone (portrait 9:16, resizeMode none, lente frontal mais larga se exposta, zoom mínimo real caps.zoom.min). v15: pré-visualização da câmara frontal tipo espelho (selfie/TikTok) — virar para a esquerda move a imagem para a esquerda no ecrã, direita para a direita; câmara traseira normal e foto/vídeo gravados sem espelho (imagem real). Efeitos removidos por completo a pedido dele (sem botão Efeitos nem overlays na cara); ficam Inverter, Melhorar cores, Definições e Multiconvidados. v14: todos os botões com função (comentários, gosto/guardar/seguir, pesquisa, definições com subpáginas, idioma com todas as línguas principais pesquisáveis e Automático no topo, conversas, perfil editável, caixas pré-live Inverter/Melhorar cores/Definições de segurança/Multiconvidados com assentos). Câmara vertical ecrã completo object-fit cover, sem caixa horizontal nem fundo desfocado. Estilo v13: preto puro estilo capturas dele — texto/ícones brancos pequenos, barra inferior preta fixa Início/Amigos/+/C. de entrada/Perfil (+ branco com sombras ciano/rosa), feed foto ecrã todo com LIVE + Comunidade/A seguir/Para Ti, Amigos igual ao feed, Entrada preta com histórias de aro rosa, perfil preto com capa roxa DIAMOND e grelha 3 colunas. Recarga escura premium integrada.

Servidor Node **sem dependências externas**, estrutura **plana sem pastas**: todos os ficheiros na raiz.

## Subir para o Render (ficheiros soltos, nunca o ZIP fechado)

1. Descomprimir o ZIP.
2. Criar repositório no GitHub e subir **os ficheiros soltos** desta pasta,
   todos na raiz: `index.html`, `styles.css`, `app.js`, `logo.webp`,
   `server.js`, `package.json`, `render.yaml`, `README.md`, `.gitignore`.
   O servidor só serve publicamente `index.html`, `styles.css`, `app.js`
   `logo.webp` e `feed.webp`; `server.js`, `package.json`, `README.md`,
   `render.yaml` e `.env` nunca são expostos.
3. No Render: **New → Web Service** → ligar o repositório.
4. Start Command: `npm start` (a porta vem da variável `PORT` do Render).
5. Plano free dá um link tipo `diamond-pro-live.onrender.com`.
   Domínio próprio é pago e liga-se depois, no painel do Render.

## Variáveis de ambiente (segredos só no Render, nunca no GitHub/ZIP)

| Variável | Para quê |
|---|---|
| `EMAIL_WEBHOOK_URL` | Endpoint HTTPS do fornecedor de email que recebe `POST {email, code}` e envia o código de verificação |
| `EMAIL_WEBHOOK_TOKEN` | Token desse fornecedor (opcional) |

## Registo por email + código — limitação real

- O código de verificação é gerado no servidor, guardado só como hash,
  expira em 10 minutos e **nunca é devolvido ao cliente**.
- Sem `EMAIL_WEBHOOK_URL` configurado, o servidor responde
  `delivery: "not_configured"` e a app diz honestamente que o envio de
  email ainda não está ligado. **Não finge envio.**
- Para registo real: ligar um fornecedor de email transacional
  (conta no nome do dono) e pôr o endpoint/token nas variáveis do Render.
- Telefone opcional. Todos os países exceto Rússia (RU fora da lista e
  recusado no servidor). Idioma segue o navegador. Sem mapa: pessoas
  perto só com permissão de localização.

## Câmara / Live

- Botão **+** entra no Criar com câmara+microfone ligados; a barra
  inferior (Início/Amigos/+/Entrada/Perfil) **desaparece** e só volta
  com a **seta de voltar atrás** no topo.
- Um só vídeo nítido vertical 9:16 a ocupar o ecrã todo de cima a baixo,
  atrás de botões pequenos transparentes fixos. Sem caixa horizontal,
  sem camada cinzenta/desfocada.
- Câmara frontal vertical ecrã completo atrás dos botões, object-fit
  cover centrado, pede portrait 1080×1920 / 9:16 e zoom mínimo da lente;
  um pouco ampliada face ao enquadramento mais longe, sem zoom gigante.
  Sem caixa horizontal nem fundo desfocado. Pinça de dois dedos amplia.
- Criar: só bola vermelha, 10 min / 60 s / 15 s / FOTO,
  CÂMARA / CRIAR / LIVE / REUNIÃO espaçados.
- Pré-live: Inverter, Melhorar, Definições, Multiconvidados (sem efeitos),
  título, objetivo, botão **Iniciar uma LIVE** pequeno roxo escuro.
- Live: chat pequeno por cima, barra de escrever pequena,
  emoji/rosa/presente/partilhar pequenos, tap-tap com coração vermelho.
- Saída: carregar sair/desligar pede **confirmar para desligar**; só
  depois sai para a página inicial e mostra o resumo (pessoas que
  entraram, diamantes ganhos, criador 80%, empresa 20%).

> A câmara precisa de HTTPS — o Render já fornece. O enquadramento final
> depende da lente do telemóvel; confirmar no aparelho real.

## Limitações reais desta versão (não fingir o contrário)

- **Sem transmissão pública real**: a live/batalha/reunião correm neste
  dispositivo. Streaming para espectadores exige servidor de mídia
  (WebRTC/SFU) e moderação — fase seguinte.
- **Pagamentos em ativação**: o ecrã de recarga (Apple Pay principal,
  MB WAY, Revolut, Google Pay, cartão bancário) é só a interface
  preparada, sem destino visível e sem cobranças nem crédito de
  diamantes. Ligar fornecedor de pagamentos na conta do dono antes de
  vender diamantes/selo verificado (15 €).
- **Dados em memória**: sessões/códigos resetam quando o serviço
  reinicia (plano free adormece). Base de dados persistente é fase
  seguinte. Contadores começam a zero — nenhum utilizador/venda inventado.
- App Store / Google Play: depois (contas de programador do dono).

## Testar localmente

```bash
npm start          # http://localhost:3000
curl localhost:3000/api/health
```
