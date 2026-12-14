import { IconeCaminhao } from './Icones.jsx';

export default function FaixaTopo() {
  return (
    <div className="faixa-topo">
      <IconeCaminhao />
      <span>
        Entrega grátis em pedidos acima de R$ 230
        <span className="so-desktop"> · Pedido mínimo de R$ 100</span>
      </span>
    </div>
  );
}
