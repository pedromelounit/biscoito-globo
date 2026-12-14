import { IconeCaminhao, IconeLoja, IconeSeta } from './Icones.jsx';

export default function Hero({ nome }) {
  return (
    <section id="topo" className="hero">
      <div className="container hero__grade">
        <div className="hero__texto">
          <span className="selo">{nome ? `Olá, ${nome.split(' ')[0]}! Bom te ver por aqui` : 'Direto da fábrica no Centro do Rio'}</span>
          <h1>O sabor da praia, entregue na sua porta.</h1>
          <p className="hero__descricao">
            Peça o biscoito de polvilho mais carioca do Brasil em poucos cliques. Receba em casa ou retire na Rua do Senado.
          </p>
          <div className="hero__botoes">
            <a href="#produtos" className="botao botao--primario botao--grande">
              Fazer meu pedido <IconeSeta />
            </a>
            <a href="#como" className="botao botao--contorno botao--grande">Como funciona</a>
          </div>
          <ul className="hero__vantagens">
            <li><IconeCaminhao /> Frete grátis acima de R$ 230</li>
            <li><IconeLoja /> Retirada no Centro</li>
          </ul>
        </div>
        <img
          className="hero__foto"
          src="/img/hero-praia.jpg"
          alt="Pacote de Biscoito Globo erguido diante da praia, com o Pão de Açúcar ao fundo"
          width="595"
          height="631"
        />
      </div>
    </section>
  );
}
