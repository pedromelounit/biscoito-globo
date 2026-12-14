import { TELEFONE_LOJA } from '../data/loja.js';

export default function Revenda() {
  return (
    <section id="revenda" className="revenda">
      <div className="container">
        <div className="revenda__caixa revelar">
          <div>
            <h2>Vende na praia, no quiosque ou na sua loja?</h2>
            <p>Fale com a gente sobre compras em maior quantidade para revenda.</p>
          </div>
          <a href={`tel:${TELEFONE_LOJA}`} className="botao botao--escuro botao--grande">Falar sobre revenda</a>
        </div>
      </div>
    </section>
  );
}
