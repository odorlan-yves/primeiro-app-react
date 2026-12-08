function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <a className="brand" href="/" aria-label="Página inicial">
          Primeiro<span>App</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#componentes">Componentes</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
