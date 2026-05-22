# Pizzaria Napoli React

Projeto de cardapio online convertido de HTML/CSS para React com Vite. A interface preserva o visual original da pizzaria e adiciona a logica funcional em componentes React.

## Tecnologias

- React
- Vite
- JavaScript
- CSS
- localStorage

## Funcionalidades

- Renderizacao do cardapio com `map`
- Filtro por categorias
- Carrinho com adicionar, remover, aumentar e diminuir quantidades
- Total recalculado automaticamente
- Persistencia do carrinho com `JSON.stringify()` e `JSON.parse()`
- Modal de resumo do pedido
- Confirmacao de pedido
- Pagina de contato com validacoes
- Layout responsivo

## Como rodar

No Windows, voce pode abrir o projeto dando dois cliques em:

```text
abrir-projeto.bat
```

Ou pelo terminal:

```bash
npm install
npm start
```

Para gerar a versao de producao:

```bash
npm run build
```

## Estrutura

```text
src/
├── assets/
│   └── imagens/
├── components/
│   ├── Header/
│   ├── Footer/
│   ├── CardProduto/
│   ├── Carrinho/
│   ├── ModalPedido/
│   └── FormContato/
├── pages/
│   ├── Home/
│   └── Contato/
├── data/
│   └── produtos.js
├── hooks/
│   └── useCarrinho.js
├── utils/
│   └── validacoes.js
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Prints em PDF

Os prints das paginas foram gerados na pasta `prints/`:

- `prints/home.pdf`
- `prints/contato.pdf`

## GitHub

Publique este repositorio no GitHub e adicione o link aqui:

```text
https://github.com/seu-usuario/pizzaria-napoli-react
```
