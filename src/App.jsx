import { useEffect, useState } from 'react';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './pages/Home/Home.jsx';
import Contato from './pages/Contato/Contato.jsx';
import useCarrinho from './hooks/useCarrinho.js';
import './App.css';

function App() {
  const [paginaAtual, setPaginaAtual] = useState(() =>
    window.location.hash === '#contato' ? 'contato' : 'home',
  );
  const carrinho = useCarrinho();

  function navegarPara(pagina) {
    setPaginaAtual(pagina);
    window.history.replaceState(null, '', pagina === 'contato' ? '#contato' : '#home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  useEffect(() => {
    function sincronizarHash() {
      setPaginaAtual(window.location.hash === '#contato' ? 'contato' : 'home');
    }

    window.addEventListener('hashchange', sincronizarHash);
    return () => window.removeEventListener('hashchange', sincronizarHash);
  }, []);

  return (
    <>
      <Header paginaAtual={paginaAtual} aoNavegar={navegarPara} />
      {paginaAtual === 'contato' ? <Contato /> : <Home carrinho={carrinho} />}
      <Footer />
    </>
  );
}

export default App;
