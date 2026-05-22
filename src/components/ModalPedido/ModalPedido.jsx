import { useEffect, useState } from 'react';
import { formatarMoeda } from '../../utils/validacoes.js';
import './ModalPedido.css';

function ModalPedido({
  aberto,
  itens,
  subtotal,
  taxaEntrega,
  total,
  quantidadeTotal,
  aoFechar,
  aoConfirmar,
}) {
  const [mensagemSucesso, setMensagemSucesso] = useState('');

  useEffect(() => {
    function fecharComEsc(evento) {
      if (evento.key === 'Escape') {
        aoFechar();
      }
    }

    if (aberto) {
      document.addEventListener('keydown', fecharComEsc);
    }

    return () => document.removeEventListener('keydown', fecharComEsc);
  }, [aberto, aoFechar]);

  if (!aberto) {
    return null;
  }

  function confirmarPedido() {
    setMensagemSucesso('Pedido confirmado com sucesso.');
    window.setTimeout(() => {
      setMensagemSucesso('');
      aoConfirmar();
    }, 900);
  }

  return (
    <div className="modal aberto" role="dialog" aria-modal="true" aria-labelledby="titulo-revisao">
      <div className="conteudo-modal">
        <div className="cabecalho-modal">
          <div>
            <p className="etiqueta">Revise seu pedido</p>
            <h2 id="titulo-revisao">Resumo do pedido</h2>
          </div>
          <button className="botao-fechar" type="button" aria-label="Fechar modal" onClick={aoFechar}>
            &times;
          </button>
        </div>

        <section className="bloco-revisao" aria-labelledby="titulo-itens-revisao">
          <h3 id="titulo-itens-revisao">Itens selecionados</h3>
          <ul className="lista-carrinho lista-revisao">
            {itens.map((item) => (
              <li className="item-carrinho" key={item.id}>
                <div className="info-item-carrinho">
                  <span>{item.nome}</span>
                  <small>
                    {item.quantidade} x {formatarMoeda(item.preco)}
                  </small>
                </div>
                <strong>{formatarMoeda(item.preco * item.quantidade)}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="bloco-revisao resumo-modal" aria-labelledby="titulo-resumo-revisao">
          <h3 id="titulo-resumo-revisao">Resumo</h3>
          <div className="resumo-carrinho">
            <div className="linha-resumo">
              <span>Quantidade total</span>
              <strong>{quantidadeTotal}</strong>
            </div>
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
          {mensagemSucesso && <p className="mensagem-sucesso-pedido">{mensagemSucesso}</p>}
          <div className="acoes-confirmacao">
            <button className="botao-secundario" type="button" onClick={aoFechar}>
              Fechar Modal
            </button>
            <button className="botao-finalizar" type="button" onClick={confirmarPedido}>
              Confirmar Pedido
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ModalPedido;
