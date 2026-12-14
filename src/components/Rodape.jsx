import { LINKS } from './Cabecalho.jsx';

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape__conteudo">
        <span className="rodape__marca">Biscoito Globo</span>
        <nav className="rodape__menu" aria-label="Rodapé">
          {LINKS.map((link) => <a key={link.href} href={link.href}>{link.texto}</a>)}
        </nav>
      </div>
      <div className="container">
        <small>Redesign conceitual, sem vínculo oficial com a marca.</small>
      </div>
    </footer>
  );
}
