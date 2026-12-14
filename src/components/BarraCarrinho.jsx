import { formatar, textoItens } from '../data/loja.js';
import { IconeCarrinho } from './Icones.jsx';

// Barra fixa com o total — aparece só no celular (controlado pelo CSS)
export default function BarraCarrinho({ itens, total, onAbrir }) {
  return (
    <div className="barra-carrinho">
      <div>
        <span className="barra-carrinho__itens">{textoItens(itens)}</span>
        <strong className="barra-carrinho__total">{formatar(total)}</strong>
      </div>
      <button type="button" className="botao botao--primario" onClick={onAbrir}>
        <IconeCarrinho /> Ver carrinho
      </button>
    </div>
  );
}
