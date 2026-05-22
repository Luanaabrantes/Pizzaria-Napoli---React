import { useState } from 'react';
import ModalPedido from '../ModalPedido/ModalPedido.jsx';
import { formatarMoeda } from '../../utils/validacoes.js';
import './Carrinho.css';

function Carrinho({
  itens,
  subtotal,
  taxaEntrega,
  total,
  quantidadeTotal,
  aoAumentar,
  aoDiminuir,
  aoRemover,
  aoLimpar,
}) {
  const [modalAberto, setModalAberto] = useState(false);
  const carrinhoVazio = itens.length === 0;

  return (
    <aside className="secao-carrinho" aria-labelledby="titulo-carrinho">
      <div className="cabecalho-carrinho">
        <div>
          <p className="etiqueta">Seu pedido</p>
          <h2 id="titulo-carrinho">Carrinho</h2>
        </div>
        <span className="contador-carrinho">
          {quantidadeTotal} {quantidadeTotal === 1 ? 'item' : 'itens'}
        </span>
      </div>

      {carrinhoVazio ? (
        <p className="mensagem-carrinho">Seu carrinho esta vazio.</p>
      ) : (
        <ul className="lista-carrinho">
          {itens.map((item) => (
            <li className="item-carrinho" key={item.id}>
              <div className="info-item-carrinho">
                <span>{item.nome}</span>
                <small>{formatarMoeda(item.preco)} cada</small>
                <strong>{formatarMoeda(item.preco * item.quantidade)}</strong>
              </div>
              <div className="acoes-item-carrinho">
                <button
                  className="botao-quantidade-carrinho"
                  type="button"
                  aria-label={`Diminuir quantidade de ${item.nome}`}
                  onClick={() => aoDiminuir(item.id)}
                >
                  -
                </button>
                <span>{item.quantidade}</span>
                <button
                  className="botao-quantidade-carrinho"
                  type="button"
                  aria-label={`Aumentar quantidade de ${item.nome}`}
                  onClick={() => aoAumentar(item.id)}
                >
                  +
                </button>
                <button className="botao-remover" type="button" onClick={() => aoRemover(item.id)}>
                  Remover
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="resumo-carrinho">
        <div className="linha-resumo">
          <span>Subtotal</span>
          <strong>{formatarMoeda(subtotal)}</strong>
        </div>
        <div className="linha-resumo">
          <span>Entrega</span>
          <strong>{formatarMoeda(taxaEntrega)}</strong>
        </div>
        <div className="linha-resumo linha-total">
          <span>Total</span>
          <strong>{formatarMoeda(total)}</strong>
        </div>
      </div>

      <button
        className="botao-finalizar"
        type="button"
        disabled={carrinhoVazio}
        onClick={() => setModalAberto(true)}
      >
        Finalizar Pedido
      </button>

      <ModalPedido
        aberto={modalAberto}
        itens={itens}
        subtotal={subtotal}
        taxaEntrega={taxaEntrega}
        total={total}
        quantidadeTotal={quantidadeTotal}
        aoFechar={() => setModalAberto(false)}
        aoConfirmar={() => {
          aoLimpar();
          setModalAberto(false);
        }}
      />
    </aside>
  );
}

export default Carrinho;
