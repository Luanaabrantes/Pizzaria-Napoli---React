import { useEffect, useMemo, useState } from 'react';

const CHAVE_CARRINHO = 'pizzaria-napoli-carrinho';
const TAXA_ENTREGA = 7.9;

function carregarCarrinhoSalvo() {
  try {
    const carrinhoSalvo = localStorage.getItem(CHAVE_CARRINHO);
    return carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];
  } catch {
    return [];
  }
}

function normalizarItem(produto, quantidade = 1) {
  return {
    id: produto.id,
    nome: produto.nome,
    preco: produto.preco,
    quantidade,
  };
}

export default function useCarrinho() {
  const [itens, setItens] = useState(carregarCarrinhoSalvo);

  useEffect(() => {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
  }, [itens]);

  const subtotal = useMemo(
    () => itens.reduce((total, item) => total + item.preco * item.quantidade, 0),
    [itens],
  );
  const quantidadeTotal = useMemo(
    () => itens.reduce((total, item) => total + item.quantidade, 0),
    [itens],
  );
  const taxaEntrega = itens.length > 0 ? TAXA_ENTREGA : 0;
  const total = subtotal + taxaEntrega;

  function adicionarProduto(produto) {
    setItens((itensAtuais) => {
      const itemExistente = itensAtuais.find((item) => item.id === produto.id);

      if (!itemExistente) {
        return [...itensAtuais, normalizarItem(produto)];
      }

      return itensAtuais.map((item) =>
        item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
      );
    });
  }

  function diminuirQuantidade(id) {
    setItens((itensAtuais) =>
      itensAtuais
        .map((item) =>
          item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item,
        )
        .filter((item) => item.quantidade > 0),
    );
  }

  function aumentarQuantidade(id) {
    setItens((itensAtuais) =>
      itensAtuais.map((item) =>
        item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item,
      ),
    );
  }

  function removerItem(id) {
    setItens((itensAtuais) => itensAtuais.filter((item) => item.id !== id));
  }

  function limparCarrinho() {
    setItens([]);
  }

  function buscarQuantidade(id) {
    return itens.find((item) => item.id === id)?.quantidade ?? 0;
  }

  return {
    itens,
    subtotal,
    taxaEntrega,
    total,
    quantidadeTotal,
    adicionarProduto,
    aumentarQuantidade,
    diminuirQuantidade,
    removerItem,
    limparCarrinho,
    buscarQuantidade,
  };
}
