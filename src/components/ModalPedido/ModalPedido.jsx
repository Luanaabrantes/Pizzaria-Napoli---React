import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
  const [confirmando, setConfirmando] = useState(false);
  const temporizadorConfirmacao = useRef(null);

  useEffect(() => {
    if (aberto) {
      setMensagemSucesso('');
      setConfirmando(false);
    }
  }, [aberto]);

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

  useEffect(() => {
    if (!aberto) {
      return undefined;
    }

    const overflowOriginal = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = overflowOriginal;
      window.clearTimeout(temporizadorConfirmacao.current);
      temporizadorConfirmacao.current = null;
    };
  }, [aberto]);

  if (!aberto) {
    return null;
  }

  function confirmarPedido() {
    if (confirmando) {
      return;
    }

    window.clearTimeout(temporizadorConfirmacao.current);
    setConfirmando(true);
    setMensagemSucesso('Pedido confirmado com sucesso.');
    temporizadorConfirmacao.current = window.setTimeout(() => {
      setMensagemSucesso('');
      setConfirmando(false);
      aoConfirmar();
    }, 900);
  }

  const modal = (
    <div className="modal" role="presentation" onClick={aoFechar}>
      <div
        className="conteudo-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-revisao"
        onClick={(evento) => evento.stopPropagation()}
      >
        <div className="cabecalho-modal">
          <div>
            <p className="etiqueta">Revise seu pedido</p>
            <h2 id="titulo-revisao">Resumo do pedido</h2>
          </div>
          <button className="botao-fechar" type="button" aria-label="Fechar modal" onClick={aoFechar}>
            &times;
          </button>
        </div>

        <div className="corpo-modal">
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
            {mensagemSucesso && (
              <p className="mensagem-sucesso-pedido" role="status" aria-live="polite">
                {mensagemSucesso}
              </p>
            )}
          </section>
        </div>

        <div className="acoes-confirmacao">
          <button className="botao-secundario" type="button" onClick={aoFechar}>
            Fechar Modal
          </button>
          <button
            className="botao-finalizar"
            type="button"
            disabled={confirmando}
            onClick={confirmarPedido}
          >
            {confirmando ? 'Confirmando...' : 'Confirmar Pedido'}
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}

export default ModalPedido;
