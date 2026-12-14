import { useMemo, useState } from 'react';
import { PRODUTOS, PEDIDO_MINIMO, FRETE_GRATIS, formatar } from '../data/loja.js';

const vazio = () => Object.fromEntries(PRODUTOS.map((p) => [p.id, 0]));

export function useCarrinho() {
  const [quantidades, setQuantidades] = useState(vazio);
  const [modo, setModo] = useState('entrega');

  const alterar = (id, delta) =>
    setQuantidades((atual) => ({ ...atual, [id]: Math.max(0, atual[id] + delta) }));

  const remover = (id) => setQuantidades((atual) => ({ ...atual, [id]: 0 }));

  const limpar = () => setQuantidades(vazio());

  const resumo = useMemo(() => {
    const itens = Object.values(quantidades).reduce((a, b) => a + b, 0);
    const total = PRODUTOS.reduce((soma, p) => soma + p.preco * quantidades[p.id], 0);
    const retirada = modo === 'retirada';

    let mensagem;
    if (itens === 0) mensagem = 'Adicione itens para começar seu pedido.';
    else if (retirada) mensagem = 'Retirada na loja, sem pedido mínimo de entrega.';
    else if (total < PEDIDO_MINIMO) mensagem = `Faltam ${formatar(PEDIDO_MINIMO - total)} para o pedido mínimo de entrega.`;
    else if (total < FRETE_GRATIS) mensagem = `Faltam ${formatar(FRETE_GRATIS - total)} para ganhar entrega grátis.`;
    else mensagem = 'Entrega grátis garantida!';

    const progresso = retirada ? (itens > 0 ? 100 : 0) : Math.min(total / FRETE_GRATIS, 1) * 100;
    const podeFinalizar = itens > 0 && (retirada || total >= PEDIDO_MINIMO);

    const escolhidos = PRODUTOS
      .filter((p) => quantidades[p.id] > 0)
      .map((p) => ({ ...p, quantidade: quantidades[p.id], subtotal: p.preco * quantidades[p.id] }));

    return { itens, total, mensagem, progresso, podeFinalizar, escolhidos };
  }, [quantidades, modo]);

  return { quantidades, modo, setModo, alterar, remover, limpar, ...resumo };
}
