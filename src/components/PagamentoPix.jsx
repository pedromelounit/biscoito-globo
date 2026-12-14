import { useEffect, useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { PIX, formatar } from '../data/loja.js';
import { gerarPix } from '../utils/pix.js';

const PRAZO = 10 * 60; // 10 minutos

export default function PagamentoPix({ total, pedidoId, onPago }) {
  const [restante, setRestante] = useState(PRAZO);
  const [copiado, setCopiado] = useState(false);

  const codigo = useMemo(
    () => gerarPix({ ...PIX, valor: total, identificador: pedidoId }),
    [total, pedidoId]
  );

  useEffect(() => {
    const timer = setInterval(() => setRestante((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(codigo);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* navegador sem permissão de área de transferência */
    }
  }

  const expirado = restante === 0;
  const minutos = String(Math.floor(restante / 60)).padStart(2, '0');
  const segundos = String(restante % 60).padStart(2, '0');

  return (
    <div className="pix">
      <div className={`pix__qr ${expirado ? 'pix__qr--expirado' : ''}`}>
        <QRCodeSVG value={codigo} size={184} fgColor="#143D22" bgColor="#FFFFFF" level="M" />
      </div>

      <p className="pix__valor">{formatar(total)}</p>
      <p className="pix__prazo" aria-live="polite">
        {expirado ? 'O código expirou. Volte e gere um novo.' : <>Pague em até <strong>{minutos}:{segundos}</strong></>}
      </p>

      <ol className="pix__passos">
        <li>Abra o app do seu banco e escolha Pix.</li>
        <li>Escaneie o QR Code ou use o código copia e cola.</li>
        <li>Confira o valor e confirme.</li>
      </ol>

      <div className="pix__copia">
        <code>{codigo}</code>
        <button type="button" className="botao botao--contorno" onClick={copiar}>
          {copiado ? 'Código copiado' : 'Copiar código'}
        </button>
      </div>

      <button type="button" className="botao botao--primario botao--grande botao--largo" onClick={onPago} disabled={expirado}>
        Já fiz o pagamento
      </button>
    </div>
  );
}
