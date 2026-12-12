# Portfólio — Juvêncio Neto

Portfólio em React (Vite) com visual inspirado no terminal do Linux.

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

## Gerar a versão de produção

```bash
npm run build
```

Os arquivos finais ficam na pasta `dist/`.

## Onde editar

Tudo está em `src/Portfolio.jsx`:

- `NOME` e `CARGO`: nome e cargo no topo.
- `SECOES`: textos de sobre, projetos e contato.
- `HABILIDADES`: lista de habilidades com ícones.
- `FOTO_URL` (final do arquivo): sua foto. Pode ser trocada por um caminho como `"/foto.jpg"` (arquivo dentro de `public/`).

## Comandos do terminal

`sobre`, `habilidades`, `projetos`, `contato`, `ajuda` e `limpar`. Podem ser clicados ou digitados.
