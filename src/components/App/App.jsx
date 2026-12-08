import Header from '../Header/Header.jsx';
import Footer from '../Footer/Footer.jsx';
import Card from '../Card/Card.jsx';
import Lista from '../Lista/Lista.jsx';

function App() {
  const tecnologias = ['JSX', 'Componentes funcionais', 'Props', 'Renderização de listas'];

  return (
    <div className="app">
      <Header />

      <main>
        <section className="hero container" id="sobre">
          <p className="eyebrow">PRIMEIROS PASSOS COM REACT</p>
          <h1>Uma aplicação feita com <span>componentes</span>.</h1>
          <p className="hero-description">
            Este projeto demonstra os conceitos iniciais do React, utilizando JSX,
            componentização e passagem de propriedades entre componentes.
          </p>
          <a className="primary-link" href="#componentes">Conheça os componentes</a>
        </section>

        <section className="section container" id="componentes">
          <div className="section-heading">
            <p className="eyebrow">ESTRUTURA DO PROJETO</p>
            <h2>Componentes reutilizáveis</h2>
            <p>Cada parte da interface foi separada em um componente funcional.</p>
          </div>

          <div className="card-grid">
            <Card
              tag="01 · Estrutura"
              title="Header"
              description="Organiza o topo da página e apresenta a navegação principal."
            />
            <Card
              tag="02 · Conteúdo"
              title="Card"
              description="Recebe título, descrição e etiqueta por meio de props."
            />
            <Card
              tag="03 · Organização"
              title="Lista"
              description="Recebe um array de textos e cria os itens usando map e key."
            />
          </div>
        </section>

        <section className="section section-soft">
          <div className="container list-layout">
            <div>
              <p className="eyebrow">NA PRÁTICA</p>
              <h2>Conceitos utilizados</h2>
              <p>Os itens abaixo são enviados ao componente Lista por meio de props.</p>
            </div>
            <Lista itens={tecnologias} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
