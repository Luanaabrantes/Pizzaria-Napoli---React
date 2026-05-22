import { useMemo, useState } from 'react';
import CardProduto from '../../components/CardProduto/CardProduto.jsx';
import Carrinho from '../../components/Carrinho/Carrinho.jsx';
import { categorias, produtos } from '../../data/produtos.js';
import './Home.css';

function Home({ carrinho }) {
  const [categoriaAtual, setCategoriaAtual] = useState('todos');
  const produtosFiltrados = useMemo(() => {
    if (categoriaAtual === 'todos') {
      return produtos;
    }

    return produtos.filter((produto) => produto.categoria === categoriaAtual);
  }, [categoriaAtual]);

  return (
    <main className="conteudo-principal">
      <section className="area-menu" id="menu" aria-labelledby="titulo-menu">
        <div className="cabecalho-menu">
          <p className="etiqueta">Delivery artesanal</p>
          <h1 id="titulo-menu">Escolha sua pizza</h1>
          <p>
            Sabores classicos, ingredientes frescos e preparo feito para chegar
            quentinho na sua mesa.
          </p>
        </div>

        <div className="barra-categorias" aria-label="Filtrar produtos por categoria">
          {categorias.map((categoria) => (
            <button
              className={`botao-categoria ${
                categoriaAtual === categoria.id ? 'ativo' : ''
              }`}
              type="button"
              key={categoria.id}
              onClick={() => setCategoriaAtual(categoria.id)}
            >
              {categoria.nome}
            </button>
          ))}
        </div>

        {produtosFiltrados.length > 0 ? (
          <div className="grade-pizzas">
            {produtosFiltrados.map((produto) => (
              <CardProduto
                key={produto.id}
                produto={produto}
                quantidadeNoCarrinho={carrinho.buscarQuantidade(produto.id)}
                aoAdicionar={carrinho.adicionarProduto}
                aoAumentar={carrinho.aumentarQuantidade}
                aoDiminuir={carrinho.diminuirQuantidade}
              />
            ))}
          </div>
        ) : (
          <p className="mensagem-filtro">Nenhum item disponivel nesta categoria ainda.</p>
        )}
      </section>

      <Carrinho
        itens={carrinho.itens}
        subtotal={carrinho.subtotal}
        taxaEntrega={carrinho.taxaEntrega}
        total={carrinho.total}
        quantidadeTotal={carrinho.quantidadeTotal}
        aoAumentar={carrinho.aumentarQuantidade}
        aoDiminuir={carrinho.diminuirQuantidade}
        aoRemover={carrinho.removerItem}
        aoLimpar={carrinho.limparCarrinho}
      />
    </main>
  );
}

export default Home;
