# RS Digital Lab — prévia de link + favicon

Esta versão preserva os projetos e movimentos e acrescenta:
- `public/og-rs-digital-lab.jpg` (1200x630, visível quando compartilhar links);
- `public/favicon.png` e `public/apple-touch-icon.png` (ícone da aba e atalhos de celular);
- metadados SSR em `src/routes/index.tsx` para o site React/TanStack;
- metadados em `public/cinema/index.html` para o deploy estático pelo Dockerfile.cinema;
- os mesmos três arquivos em `public/cinema/` para validar com abertura local.

Se o site publicado usar o Dockerfile.cinema, mantenha esse Dockerfile e faça o deploy atualizado. Se usar React, mantenha o Dockerfile normal e valide build/SSR do TanStack no seu ambiente.

O servidor deve responder `HTTP 200` e `Content-Type: image/jpeg` para https://rsdigitallab.com/og-rs-digital-lab.jpg. As metatags precisam estar no HTML inicial servido ao robô, não inseridas pelo JS depois.

Atenção: esta entrega não publicou o código no GitHub/EasyPanel. Para conferir o resultado, envie https://rsdigitallab.com/ num WhatsApp e, se aparecer imagem antiga, verifique o cache da plataforma (Facebook Sharing Debugger/LinkedIn Post Inspector).
