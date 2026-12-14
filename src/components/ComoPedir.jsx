const PASSOS = [
  { titulo: 'Escolha', texto: 'Monte seu pedido com o salgado, o doce ou os dois, direto na página inicial.' },
  { titulo: 'Entrega ou retirada', texto: 'Receba em casa ou busque na nossa loja no Centro do Rio de Janeiro.' },
  { titulo: 'Confirme e pronto', texto: 'Informe seus dados uma única vez e seu pedido já entra na fila.' }
];

export default function ComoPedir() {
  return (
    <section id="como" className="como">
      <div className="container">
        <h2 className="revelar">Pedir ficou simples</h2>
        <ol className="passos">
          {PASSOS.map((passo, i) => (
            <li key={passo.titulo} className="passo revelar" style={{ '--atraso': `${i * 120}ms` }}>
              <span className="passo__numero">{String(i + 1).padStart(2, '0')}</span>
              <h3>{passo.titulo}</h3>
              <p>{passo.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
