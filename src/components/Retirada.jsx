import { HORARIO } from '../data/loja.js';
import { IconePino, IconeRelogio } from './Icones.jsx';

const BUSCA = 'Rua do Senado, 273 Centro Rio de Janeiro';

export default function Retirada() {
  return (
    <section id="retirada" className="retirada">
      <div className="container retirada__grade">
        <div className="retirada__texto revelar">
          <h2>Prefere buscar? A gente te espera.</h2>
          <p className="info">
            <IconePino className="icone--verde" />
            <span>Rua do Senado, 273-A — Centro<br />Rio de Janeiro/RJ</span>
          </p>
          <p className="info">
            <IconeRelogio className="icone--verde" />
            <span>Todos os dias aberto 24 horas</span>
          </p>
          <a
            className="botao botao--contorno"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSCA)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir no mapa
          </a>
        </div>
        <div className="retirada__mapa revelar" style={{ '--atraso': '150ms' }}>
          <iframe
            title="Mapa da loja na Rua do Senado, 273-A"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(BUSCA)}&z=16&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
