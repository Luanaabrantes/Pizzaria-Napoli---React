import { formatarMoeda } from '../../utils/validacoes.js';
import './CardProduto.css';

function CardProduto({
  produto,
  quantidadeNoCarrinho,
  aoAdicionar,
  aoAumentar,
  aoDiminuir,
}) {
  const estaNoCarrinho = quantidadeNoCarrinho > 0;

  return (
    <article className="card-pizza">
      <div className="imagem-pizza">
        <img src={produto.imagem} alt={produto.alt} width="180" height="180" />
      </div>
      <div className="conteudo-card">
        <h2>{produto.nome}</h2>
        <p>{produto.descricao}</p>
        <div className="rodape-card">
          <strong className="preco-pizza">{formatarMoeda(produto.preco)}</strong>
          {!estaNoCarrinho ? (
            <button className="botao-pedir" type="button" onClick={() => aoAdicionar(produto)}>
              Adicionar ao carrinho
            </button>
          ) : (
            <div className="controle-quantidade">
              <button
                type="button"
                className="botao-quantidade"
                aria-label={`Diminuir quantidade de ${produto.nome}`}
                onClick={() => aoDiminuir(produto.id)}
              >
                -
              </button>
              <span className="quantidade-card">{quantidadeNoCarrinho}</span>
              <button
                type="button"
                className="botao-quantidade"
                aria-label={`Aumentar quantidade de ${produto.nome}`}
                onClick={() => aoAumentar(produto.id)}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default CardProduto;
