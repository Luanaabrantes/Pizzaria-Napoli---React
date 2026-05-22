import { useState } from 'react';
import logo from '../../assets/imagens/logo.png';
import './Header.css';

function Header({ paginaAtual, aoNavegar }) {
  const [menuAberto, setMenuAberto] = useState(false);

  function selecionarPagina(pagina) {
    aoNavegar(pagina);
    setMenuAberto(false);
  }

  return (
    <header className="cabecalho-principal">
      <button
        className="logo"
        type="button"
        aria-label="Pagina inicial da Pizzaria Napoli"
        onClick={() => selecionarPagina('home')}
      >
        <img src={logo} alt="Logo da Pizzaria Napoli" width="84" height="84" />
        <span>Pizzaria Napoli</span>
      </button>

      <nav
        className={`menu-navegacao ${menuAberto ? 'menu-navegacao-aberto' : ''}`}
        aria-label="Navegacao principal"
      >
        <ul>
          <li>
            <button
              className={paginaAtual === 'home' ? 'ativo' : ''}
              type="button"
              onClick={() => selecionarPagina('home')}
            >
              Home
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => {
                selecionarPagina('home');
                window.setTimeout(() => {
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }, 0);
              }}
            >
              Menu
            </button>
          </li>
          <li>
            <button
              className={paginaAtual === 'contato' ? 'ativo' : ''}
              type="button"
              onClick={() => selecionarPagina('contato')}
            >
              Contato
            </button>
          </li>
        </ul>
      </nav>

      <button
        className="menu-hamburger"
        type="button"
        aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuAberto}
        onClick={() => setMenuAberto((aberto) => !aberto)}
      >
        <span>&#9776;</span>
      </button>
    </header>
  );
}

export default Header;
