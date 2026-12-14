import { useState } from 'react';
import { PARCELAS_MAX, formatar } from '../data/loja.js';
import { bandeira, mascararNumero, mascararValidade, numeroValido, soDigitos, validadeValida } from '../utils/cartao.js';

// ATENÇÃO: formulário de demonstração. Em produção, os dados do cartão devem ir direto
// para o gateway (Mercado Pago, Stripe, Pagar.me...) usando o SDK dele — nunca para o seu servidor.
export default function PagamentoCartao({ total, onPagar }) {
  const [cartao, setCartao] = useState({ numero: '', nome: '', validade: '', cvv: '', parcelas: '1' });
  const [virado, setVirado] = useState(false);
  const [erro, setErro] = useState('');

  const marca = bandeira(cartao.numero);
  const mudar = (campo, valor) => setCartao((c) => ({ ...c, [campo]: valor }));

  function enviar(e) {
    e.preventDefault();
    if (!numeroValido(cartao.numero)) return setErro('Confira o número do cartão.');
    if (cartao.nome.trim().length < 3) return setErro('Informe o nome como está no cartão.');
    if (!validadeValida(cartao.validade)) return setErro('Confira a validade do cartão.');
    if (soDigitos(cartao.cvv).length < 3) return setErro('Informe o código de segurança.');
    setErro('');
    onPagar({ bandeira: marca, final: soDigitos(cartao.numero).slice(-4), parcelas: Number(cartao.parcelas) });
  }

  const opcoesParcelas = Array.from({ length: PARCELAS_MAX }, (_, i) => i + 1);

  return (
    <form className="cartao" onSubmit={enviar} noValidate>
      <div className="cartao-preview" aria-hidden="true">
        <div className={`cartao-preview__interno ${virado ? 'virado' : ''}`}>
          <div className="cartao-preview__frente">
            <div className="cartao-preview__topo">
              <span className="cartao-preview__chip" />
              <span className="cartao-preview__marca">{marca}</span>
            </div>
            <span className="cartao-preview__numero">{cartao.numero || '•••• •••• •••• ••••'}</span>
            <div className="cartao-preview__rodape">
              <span>{cartao.nome.toUpperCase() || 'NOME NO CARTÃO'}</span>
              <span>{cartao.validade || 'MM/AA'}</span>
            </div>
          </div>
          <div className="cartao-preview__verso">
            <span className="cartao-preview__tarja" />
            <span className="cartao-preview__cvv">{cartao.cvv || '•••'}</span>
          </div>
        </div>
      </div>

      <div className="formulario">
        <label>
          Número do cartão
          <input
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="0000 0000 0000 0000"
            value={cartao.numero}
            onChange={(e) => mudar('numero', mascararNumero(e.target.value))}
          />
        </label>
        <label>
          Nome no cartão
          <input autoComplete="cc-name" value={cartao.nome} onChange={(e) => mudar('nome', e.target.value)} />
        </label>
        <div className="formulario__linha">
          <label>
            Validade
            <input
              inputMode="numeric"
              autoComplete="cc-exp"
              placeholder="MM/AA"
              value={cartao.validade}
              onChange={(e) => mudar('validade', mascararValidade(e.target.value))}
            />
          </label>
          <label>
            CVV
            <input
              inputMode="numeric"
              autoComplete="cc-csc"
              placeholder="123"
              value={cartao.cvv}
              onFocus={() => setVirado(true)}
              onBlur={() => setVirado(false)}
              onChange={(e) => mudar('cvv', soDigitos(e.target.value).slice(0, 4))}
            />
          </label>
        </div>
        <label>
          Parcelas
          <select value={cartao.parcelas} onChange={(e) => mudar('parcelas', e.target.value)}>
            {opcoesParcelas.map((n) => (
              <option key={n} value={n}>
                {n}x de {formatar(total / n)} sem juros
              </option>
            ))}
          </select>
        </label>

        <p className="formulario__erro" role="alert">{erro}</p>
        <button type="submit" className="botao botao--primario botao--grande botao--largo">
          Pagar {formatar(total)}
        </button>
      </div>
    </form>
  );
}
