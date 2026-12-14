import { useState } from 'react';
import { IconeCarrinho, IconeMenu, IconeFechar } from './Icones.jsx';

export const LINKS = [
  { href: '#produtos', texto: 'Produtos' },
  { href: '#como', texto: 'Como pedir' },
  { href: '#retirada', texto: 'Retirada' },
  { href: '#revenda', texto: 'Revenda' }
];

export default function Cabecalho({ itens, conta, onSair, onEntrar, onAbrirCarrinho }) {
  const [menuAberto, setMenuAberto] = useState(false);
  const primeiroNome = conta?.nome.split(' ')[0];

  return (
    <header className="cabecalho">
      <div className="container cabecalho__conteudo">
        <a href="#topo" className="marca">
          <img src="/img/logo-globo.png" alt="" className="marca__logo" width="52" height="52" />
          <span className="marca__nome">Biscoito Globo</span>
        </a>

        <nav id="menu" className={`menu ${menuAberto ? 'aberto' : ''}`} aria-label="Principal">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuAberto(false)}>
              {link.texto}
            </a>
          ))}
          {conta ? (
            <button type="button" className="menu__conta" onClick={onSair}>Sair ({primeiroNome})</button>
          ) : (
            <button type="button" className="menu__conta" onClick={onEntrar}>Entrar ou criar conta</button>
          )}
        </nav>

        <div className="cabecalho__acoes">
          <button type="button" className="botao botao--primario botao-carrinho" aria-label={`Abrir carrinho, ${itens} itens`} onClick={onAbrirCarrinho}>
            <IconeCarrinho />
            <span className="so-desktop">Carrinho</span>
            {/* A key muda a cada item e reinicia a animação do contador */}
            <span key={itens} className={`contador ${itens > 0 ? 'pulou' : ''}`}>{itens}</span>
          </button>
          <button
            type="button"
            className="botao-menu"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
            aria-controls="menu"
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            {menuAberto ? <IconeFechar /> : <IconeMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
