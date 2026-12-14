import { formatar } from '../data/loja.js';
import { IconeMais, IconeMenos } from './Icones.jsx';

export default function ProdutoCard({ produto, quantidade, onAlterar }) {
  return (
    <article className="card">
      <div className="card__foto">
        <span className="card__tag">{produto.tag}</span>
        <img src={produto.foto} alt={produto.alt} loading="lazy" />
      </div>
      <div className="card__corpo">
        <h3 className="card__nome">{produto.nome}</h3>
        <p className="card__descricao">{produto.descricao}</p>
        <div className="card__rodape">
          <span className="card__preco">{formatar(produto.preco)}</span>

          {quantidade === 0 ? (
            <button
              type="button"
              className="botao botao--primario botao-adicionar"
              aria-label={`Adicionar ${produto.nome}`}
              onClick={() => onAlterar(1)}
            >
              <IconeMais /><span>Adicionar</span>
            </button>
          ) : (
            <div className="quantidade">
              <button type="button" className="quantidade__botao" aria-label={`Diminuir ${produto.nome}`} onClick={() => onAlterar(-1)}>
                <IconeMenos />
              </button>
              <span className="quantidade__valor" aria-live="polite">{quantidade}</span>
              <button type="button" className="quantidade__botao quantidade__botao--mais" aria-label={`Aumentar ${produto.nome}`} onClick={() => onAlterar(1)}>
                <IconeMais />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
