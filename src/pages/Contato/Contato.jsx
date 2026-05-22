import FormContato from '../../components/FormContato/FormContato.jsx';
import './Contato.css';

function Contato() {
  return (
    <main className="pagina-contato">
      <section className="cabecalho-contato" aria-labelledby="titulo-contato">
        <p className="etiqueta">Fale conosco</p>
        <h1 id="titulo-contato">Contato</h1>
        <p>Envie sua mensagem para a Pizzaria Napoli.</p>
      </section>
      <FormContato />
    </main>
  );
}

export default Contato;
