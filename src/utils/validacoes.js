const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarContato({ nome, email, mensagem }) {
  const erros = {};

  if (!nome.trim()) {
    erros.nome = 'Informe seu nome.';
  }

  if (!email.trim()) {
    erros.email = 'Informe seu e-mail.';
  } else if (!emailRegex.test(email)) {
    erros.email = 'Informe um e-mail valido.';
  }

  if (!mensagem.trim()) {
    erros.mensagem = 'Escreva uma mensagem.';
  } else if (mensagem.trim().length < 10) {
    erros.mensagem = 'A mensagem precisa ter pelo menos 10 caracteres.';
  }

  return erros;
}

export function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}
