import { useEffect, useRef, useState } from 'react';
import { ENDERECO_LOJA, FRETE_GRATIS, formatar } from '../data/loja.js';
import { IconeFechar } from './Icones.jsx';
import PagamentoPix from './PagamentoPix.jsx';
import PagamentoCartao from './PagamentoCartao.jsx';

const ETAPAS = [
  { id: 'dados', texto: 'Seus dados' },
  { id: 'pagamento', texto: 'Pagamento' },
  { id: 'sucesso', texto: 'Confirmação' }
];

const novoId = () => `BG${Date.now().toString(36).toUpperCase()}`;

export default function Checkout({ aberto, onFechar, onVoltarCarrinho, carrinho, conta }) {
  const dialogo = useRef(null);
  const [etapa, setEtapa] = useState('dados');
  const [dados, setDados] = useState({ nome: '', telefone: '', endereco: '' });
  const [pedido, setPedido] = useState(null);
  const [metodo, setMetodo] = useState('pix');
  const [erro, setErro] = useState('');
  const [editando, setEditando] = useState(false);
  const retirada = carrinho.modo === 'retirada';

  // Abre/fecha o <dialog> nativo e preenche com os dados da conta
  useEffect(() => {
    const el = dialogo.current;
    if (aberto && !el.open) {
      setEtapa('dados');
      setErro('');
      setMetodo('pix');
      setDados({
        nome: conta?.nome ?? '',
        email: conta?.email ?? '',
        telefone: conta?.telefone ?? '',
        endereco: conta?.endereco ?? ''
      });
      // Sem conta, ou sem endereço para entrega: abre direto o formulário
      setEditando(!conta || (carrinho.modo === 'entrega' && !conta.endereco));
      el.showModal();
    }
    if (!aberto && el.open) el.close();
  }, [aberto, conta]); // eslint-disable-line react-hooks/exhaustive-deps

  const mudar = (e) => setDados((d) => ({ ...d, [e.target.name]: e.target.value }));

  function irParaPagamento(e) {
    e.preventDefault();
    if (dados.nome.trim().length < 2) return setErro('Informe seu nome.');
    if (dados.telefone.replace(/\D/g, '').length < 10) return setErro('Informe um telefone com DDD.');
    if (!retirada && !dados.endereco.trim()) {
      setEditando(true);
      return setErro('Informe o endereço de entrega.');
    }
    setErro('');

    // "Congela" o pedido para o pagamento não mudar se o carrinho mudar
    setPedido({
      id: novoId(),
      cliente: dados,
      modo: carrinho.modo,
      itens: carrinho.escolhidos.map(({ id, nome, quantidade, subtotal }) => ({ id, nome, quantidade, subtotal })),
      total: carrinho.total
    });
    setEtapa('pagamento');
  }

  function concluir(pagamento) {
    setEtapa('processando');
    // Simulação: aqui entraria a confirmação real do gateway de pagamento
    setTimeout(() => {
      const final = { ...pedido, pagamento };
      console.log('Pedido pago:', final);
      setPedido(final);
      carrinho.limpar();
      setEtapa('sucesso');
    }, 2200);
  }

  const indiceEtapa = ETAPAS.findIndex((e) => e.id === (etapa === 'processando' ? 'pagamento' : etapa));
  const freteGratis = carrinho.total >= FRETE_GRATIS;

  return (
    <dialog
      ref={dialogo}
      className="checkout"
      aria-labelledby="checkout-titulo"
      onClose={onFechar}
      onClick={(e) => { if (e.target === dialogo.current && etapa !== 'processando') onFechar(); }}
    >
      {etapa !== 'processando' && (
        <button type="button" className="checkout__fechar" aria-label="Fechar" onClick={onFechar}>
          <IconeFechar />
        </button>
      )}

      <ol className="etapas" aria-label="Etapas do pedido">
        {ETAPAS.map((e, i) => (
          <li
            key={e.id}
            className={`etapas__item ${i < indiceEtapa ? 'feita' : ''} ${i === indiceEtapa ? 'atual' : ''}`}
            aria-current={i === indiceEtapa ? 'step' : undefined}
          >
            <span className="etapas__bolinha">{i + 1}</span>
            {e.texto}
          </li>
        ))}
      </ol>

      <div className="etapa-entrar" key={etapa}>
        {etapa === 'dados' && (
          <>
            <h2 id="checkout-titulo">Confira seus dados</h2>

            <form className="formulario" onSubmit={irParaPagamento} noValidate>
              {editando ? (
                <div className="formulario__campos etapa-entrar">
                  <label>
                    Nome
                    <input name="nome" autoComplete="name" value={dados.nome} onChange={mudar} />
                  </label>
                  <label>
                    Telefone (WhatsApp)
                    <input name="telefone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(21) 90000-0000" value={dados.telefone} onChange={mudar} />
                  </label>
                  {!retirada && (
                    <label>
                      Endereço de entrega
                      <input name="endereco" autoComplete="street-address" placeholder="Rua, número, bairro e cidade" value={dados.endereco} onChange={mudar} />
                    </label>
                  )}
                </div>
              ) : (
                <div className="dados-conta etapa-entrar">
                  <div className="dados-conta__topo">
                    <span className="dados-conta__avatar" aria-hidden="true">{dados.nome.trim().charAt(0).toUpperCase()}</span>
                    <div>
                      <strong>{dados.nome}</strong>
                      <span>{dados.email}</span>
                    </div>
                  </div>
                  <dl className="dados-conta__lista">
                    <div>
                      <dt>Telefone</dt>
                      <dd>{dados.telefone}</dd>
                    </div>
                    <div>
                      <dt>{retirada ? 'Retirada' : 'Entrega em'}</dt>
                      <dd>{retirada ? ENDERECO_LOJA : dados.endereco}</dd>
                    </div>
                  </dl>
                  <button type="button" className="dados-conta__editar" onClick={() => setEditando(true)}>
                    Editar dados
                  </button>
                </div>
              )}

              <div className="checkout__resumo">
                <span>{carrinho.itens} {carrinho.itens === 1 ? 'item' : 'itens'} · {retirada ? 'Retirada grátis' : freteGratis ? 'Entrega grátis' : 'Entrega calculada no endereço'}</span>
                <strong>{formatar(carrinho.total)}</strong>
              </div>

              <p className="formulario__erro" role="alert">{erro}</p>
              <button type="submit" className="botao botao--primario botao--grande botao--largo">Ir para o pagamento</button>
            </form>

            <button type="button" className="checkout__voltar" onClick={onVoltarCarrinho}>
              Voltar ao carrinho
            </button>
          </>
        )}

        {etapa === 'pagamento' && pedido && (
          <>
            <h2 id="checkout-titulo">Como você quer pagar?</h2>
            <div className="metodos" role="tablist" aria-label="Forma de pagamento">
              <button type="button" role="tab" aria-selected={metodo === 'pix'} className="metodo" onClick={() => setMetodo('pix')}>
                <strong>Pix</strong>
                <span>Aprovação na hora</span>
              </button>
              <button type="button" role="tab" aria-selected={metodo === 'cartao'} className="metodo" onClick={() => setMetodo('cartao')}>
                <strong>Cartão de crédito</strong>
                <span>Em até 3x sem juros</span>
              </button>
            </div>

            <div className="etapa-entrar" key={metodo}>
              {metodo === 'pix' ? (
                <PagamentoPix total={pedido.total} pedidoId={pedido.id} onPago={() => concluir({ metodo: 'Pix' })} />
              ) : (
                <PagamentoCartao total={pedido.total} onPagar={(info) => concluir({ metodo: 'Cartão', ...info })} />
              )}
            </div>

            <button type="button" className="checkout__voltar" onClick={() => setEtapa('dados')}>
              Voltar e editar dados
            </button>
          </>
        )}

        {etapa === 'processando' && (
          <div className="processando" role="status">
            <span className="girando girando--grande" aria-hidden="true" />
            <h2 id="checkout-titulo">Confirmando pagamento</h2>
            <p>Isso leva só alguns segundos.</p>
          </div>
        )}

        {etapa === 'sucesso' && pedido && (
          <div className="sucesso">
            <svg className="sucesso__check" viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="24" />
              <path d="M15 27l7 7 15-16" />
            </svg>
            <h2 id="checkout-titulo">Pedido confirmado</h2>
            <p>
              Pedido <strong>{pedido.id}</strong> pago com {pedido.pagamento.metodo}
              {pedido.pagamento.final ? ` final ${pedido.pagamento.final}` : ''}.
              {pedido.modo === 'retirada'
                ? ' Você já pode retirar na Rua do Senado, 273-A.'
                : ' Vamos avisar pelo WhatsApp quando sair para entrega.'}
            </p>
            <button type="button" className="botao botao--primario botao--grande botao--largo" onClick={onFechar}>
              Voltar ao site
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
