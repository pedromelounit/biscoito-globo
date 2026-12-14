import { useEffect, useRef } from 'react';
import { ENDERECO_LOJA, PEDIDO_MINIMO, formatar, textoItens } from '../data/loja.js';
import { IconeCarrinho, IconeFechar, IconeMais, IconeMenos, IconeSeta } from './Icones.jsx';

const MODOS = [
  { id: 'entrega', texto: 'Entrega' },
  { id: 'retirada', texto: 'Retirada' }
];

export default function Carrinho({ aberto, onFechar, carrinho, onFinalizar }) {
  const gaveta = useRef(null);
  const { escolhidos, itens, total, progresso, mensagem, modo, setModo, podeFinalizar, alterar, remover } = carrinho;

  // Abre/fecha o <dialog> nativo junto com o estado do React
  useEffect(() => {
    const el = gaveta.current;
    if (aberto && !el.open) el.showModal();
    if (!aberto && el.open) el.close();
  }, [aberto]);

  function verProdutos() {
    onFechar();
    document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <dialog
      ref={gaveta}
      className="gaveta"
      aria-labelledby="gaveta-titulo"
      onClose={onFechar}
      onClick={(e) => { if (e.target === gaveta.current) onFechar(); }}
    >
      <div className="gaveta__conteudo">
        <header className="gaveta__topo">
          <div>
            <h2 id="gaveta-titulo">Seu carrinho</h2>
            <span className="gaveta__itens">{textoItens(itens)}</span>
          </div>
          <button type="button" className="checkout__fechar gaveta__fechar" aria-label="Fechar carrinho" onClick={onFechar}>
            <IconeFechar />
          </button>
        </header>

        {itens === 0 ? (
          <div className="gaveta__vazia">
            <span className="gaveta__vazia-icone"><IconeCarrinho /></span>
            <p>Seu carrinho está vazio.</p>
            <button type="button" className="botao botao--primario" onClick={verProdutos}>Ver produtos</button>
          </div>
        ) : (
          <>
            <ul className="gaveta__lista">
              {escolhidos.map((p) => (
                <li key={p.id} className="item">
                  <img src={p.foto} alt="" className="item__foto" />
                  <div className="item__info">
                    <strong>{p.nome}</strong>
                    <span>{formatar(p.preco)} cada</span>
                    <button type="button" className="item__remover" onClick={() => remover(p.id)}>Remover</button>
                  </div>
                  <div className="item__lado">
                    <strong>{formatar(p.subtotal)}</strong>
                    <div className="quantidade quantidade--pequena">
                      <button type="button" className="quantidade__botao" aria-label={`Diminuir ${p.nome}`} onClick={() => alterar(p.id, -1)}>
                        <IconeMenos />
                      </button>
                      <span className="quantidade__valor" aria-live="polite">{p.quantidade}</span>
                      <button type="button" className="quantidade__botao quantidade__botao--mais" aria-label={`Aumentar ${p.nome}`} onClick={() => alterar(p.id, 1)}>
                        <IconeMais />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="gaveta__rodape">
              <fieldset className="modos">
                <legend>Como quer receber?</legend>
                <div className="modos__opcoes">
                  {MODOS.map((m) => (
                    <button key={m.id} type="button" className="modo" aria-pressed={modo === m.id} onClick={() => setModo(m.id)}>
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
              <p className="gaveta__mensagem" aria-live="polite">{mensagem}</p>

              <div className="gaveta__total">
                <span>Total</span>
                <strong>{formatar(total)}</strong>
              </div>

              <button
                type="button"
                className="botao botao--amarelo botao--grande botao--largo"
                disabled={!podeFinalizar}
                onClick={onFinalizar}
              >
                Finalizar pedido <IconeSeta />
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
