import frangoSupreme from '../assets/imagens/frango-supreme.png';
import pepperoni from '../assets/imagens/pepperoni.png';
import quatroQueijos from '../assets/imagens/quatro-queijos.png';

export const categorias = [
  { id: 'todos', nome: 'Todos' },
  { id: 'tradicionais', nome: 'Tradicionais' },
  { id: 'especiais', nome: 'Especiais' },
  { id: 'doces', nome: 'Doces' },
  { id: 'bebidas', nome: 'Bebidas' },
];

export const produtos = [
  {
    id: 'pepperoni',
    nome: 'Pepperoni Especial',
    descricao: 'Pepperoni, mussarela, tomate cereja, molho de tomate e azeitona.',
    preco: 49.9,
    categoria: 'especiais',
    imagem: pepperoni,
    alt: 'Pizza de Pepperoni Especial',
  },
  {
    id: 'frango',
    nome: 'Frango Supreme',
    descricao: 'Frango temperado, mussarela, tomate, molho de tomate e oregano.',
    preco: 44.9,
    categoria: 'tradicionais',
    imagem: frangoSupreme,
    alt: 'Pizza de Frango Supreme',
  },
  {
    id: 'quatro-queijos',
    nome: 'Quatro Queijos',
    descricao: 'Gorgonzola, parmesao, mussarela e provolone com massa crocante.',
    preco: 47.9,
    categoria: 'tradicionais',
    imagem: quatroQueijos,
    alt: 'Pizza de Quatro Queijos',
  },
];
