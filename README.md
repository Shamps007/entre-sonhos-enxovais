# Entre Sonhos Enxovais

Catálogo da loja. O site mostra as peças e leva a conversa para o WhatsApp. Não há preços nem checkout.

## Onde editar

- Textos da loja, WhatsApp, e-mail e Instagram: `src/dados/loja.js`
- Peças, categorias e fotos: `src/dados/catalogo.js`
- Cenas da abertura: `cenasAbertura` em `src/dados/loja.js`
- Fotos: `public/assets/fotos/`

WhatsApp principal: 47 99708-9187  
WhatsApp reserva: 47 99695-2800

## Como rodar

```bash
npm install
npm run dev
```

O site abre em `http://127.0.0.1:4173`.

Para gerar a versão de publicação:

```bash
npm run build
```

A pasta `dist/` é o que vai para o GitHub Pages. Mantenha `CNAME` e `.nojekyll`.
