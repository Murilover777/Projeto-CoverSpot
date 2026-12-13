# CoverSpot

MVP desenvolvido no COTEMIG para conectar bandas cover e estabelecimentos.

## Execução local

Na raiz, execute `npm ci`. Em terminais separados, execute `cd server/src && node server.js` e `npm run dev -w client`. O Vite encaminha /api para a porta 3000. O servidor mantém o SQLite em server/src/cover_spot.db.

## Demonstração na Vercel

Use a raiz do repositório. A função api/index.js atende o Express. Cada instância tem um SQLite em memória independente. Dados e sessões podem desaparecer entre requisições. Use somente informações fictícias. Para uso real, configure um banco persistente compartilhado e JWT_SECRET. A recuperação por e-mail exige SMTP_USER, SMTP_PASS e APP_URL.
