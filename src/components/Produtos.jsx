import { PRODUTOS } from '../data/loja.js';
import ProdutoCard from './ProdutoCard.jsx';

export default function Produtos({ carrinho }) {
  return (
    <section id="produtos" className="produtos">
      <div className="container">
        <header className="secao__cabecalho revelar">
          <h2>Escolha seus biscoitos</h2>
          <p>Adicione ao carrinho e finalize quando quiser.</p>
        </header>

        <div className="produtos__lista">
          {PRODUTOS.map((produto) => (
            <ProdutoCard
              key={produto.id}
              produto={produto}
              quantidade={carrinho.quantidades[produto.id]}
              onAlterar={(delta) => carrinho.alterar(produto.id, delta)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
