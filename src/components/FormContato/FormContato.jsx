import { useState } from 'react';
import { validarContato } from '../../utils/validacoes.js';
import './FormContato.css';

const estadoInicial = {
  nome: '',
  email: '',
  mensagem: '',
};

function FormContato() {
  const [formulario, setFormulario] = useState(estadoInicial);
  const [erros, setErros] = useState({});
  const [sucesso, setSucesso] = useState('');

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario((dadosAtuais) => ({ ...dadosAtuais, [name]: value }));
    setErros((errosAtuais) => ({ ...errosAtuais, [name]: '' }));
    setSucesso('');
  }

  function enviarFormulario(evento) {
    evento.preventDefault();
    const errosValidacao = validarContato(formulario);

    if (Object.keys(errosValidacao).length > 0) {
      setErros(errosValidacao);
      setSucesso('');
      return;
    }

    setFormulario(estadoInicial);
    setErros({});
    setSucesso('Mensagem enviada com sucesso.');
  }

  return (
    <form className="form-contato" onSubmit={enviarFormulario} noValidate>
      <div className="campo-formulario">
        <label htmlFor="nome">Nome</label>
        <input
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          value={formulario.nome}
          onChange={atualizarCampo}
          aria-describedby={erros.nome ? 'erro-nome' : undefined}
        />
        {erros.nome && (
          <span className="erro-campo" id="erro-nome">
            {erros.nome}
          </span>
        )}
      </div>

      <div className="campo-formulario">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={formulario.email}
          onChange={atualizarCampo}
          aria-describedby={erros.email ? 'erro-email' : undefined}
        />
        {erros.email && (
          <span className="erro-campo" id="erro-email">
            {erros.email}
          </span>
        )}
      </div>

      <div className="campo-formulario">
        <label htmlFor="mensagem">Mensagem</label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows="6"
          value={formulario.mensagem}
          onChange={atualizarCampo}
          aria-describedby={erros.mensagem ? 'erro-mensagem' : undefined}
        />
        {erros.mensagem && (
          <span className="erro-campo" id="erro-mensagem">
            {erros.mensagem}
          </span>
        )}
      </div>

      <button className="botao-finalizar" type="submit">
        Enviar mensagem
      </button>
      {sucesso && <p className="mensagem-sucesso">{sucesso}</p>}
    </form>
  );
}

export default FormContato;
