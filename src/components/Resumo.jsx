import { ENDERECO_LOJA, PEDIDO_MINIMO, formatar, textoItens } from '../data/loja.js';
import { IconeSeta } from './Icones.jsx';

const MODOS = [
  { id: 'entrega', texto: 'Entrega' },
  { id: 'retirada', texto: 'Retirada' }
];

export default function Resumo({ carrinho, onFinalizar }) {
  const { itens, total, progresso, mensagem, modo, setModo, podeFinalizar } = carrinho;

  return (
    <aside id="resumo" className="resumo" aria-labelledby="resumo-titulo">
      <div className="resumo__linha">
        <h3 id="resumo-titulo">Seu pedido</h3>
        <span className="resumo__itens">{textoItens(itens)}</span>
      </div>
      <div className="resumo__linha resumo__linha--total">
        <span>Total</span>
        <strong>{formatar(total)}</strong>
      </div>

      <div
        className="progresso"
        role="progressbar"
        aria-label="Progresso até a entrega grátis"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progresso)}
      >
        <div className="progresso__barra" style={{ width: `${progresso}%` }} />
      </div>
      <p className="resumo__mensagem" aria-live="polite">{mensagem}</p>

      <fieldset className="modos">
        <legend>Como quer receber?</legend>
        <div className="modos__opcoes">
          {MODOS.map((m) => (
            <button
              key={m.id}
              type="button"
              className="modo"
              aria-pressed={modo === m.id}
              onClick={() => setModo(m.id)}
            >
              {m.texto}
            </button>
          ))}
        </div>
        <p className="modos__info">
          {modo === 'retirada'
            ? ENDERECO_LOJA
            : `Pedido mínimo de ${formatar(PEDIDO_MINIMO)}. Taxa de entrega calculada no endereço.`}
        </p>
      </fieldset>

      <button
        type="button"
        className="botao botao--amarelo botao--grande botao--largo"
        disabled={!podeFinalizar}
        onClick={onFinalizar}
      >
        Finalizar pedido <IconeSeta />
      </button>
    </aside>
  );
}
