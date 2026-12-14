# Biscoito Globo — Redesign conceitual (React + Vite)

## Rodar no computador
1. Instale o Node.js (versão 18 ou mais nova).
2. Na pasta do projeto:
   npm install
   npm run dev
3. Abra o endereço que aparecer no terminal (geralmente http://localhost:5173).

## Gerar a versão para publicar
   npm run build
Os arquivos finais ficam na pasta `dist/` (dá para subir na Vercel, Netlify etc.).

## Onde editar
- Preços, produtos, horário, chave Pix e parcelas: src/data/loja.js
- Seções do site: src/components/
- Tela de criar conta / entrar: src/components/TelaConta.jsx
- Checkout e pagamento: src/components/Checkout.jsx, PagamentoPix.jsx, PagamentoCartao.jsx
- Lógica do carrinho e da conta: src/hooks/
- Visual e animações: src/index.css

## Antes de usar com clientes reais
- Conta: hoje fica salva só no navegador (demonstração). Para uso real, ligar a um
  serviço de autenticação (Firebase Auth, Supabase, API própria).
- Pix: com a chave real em src/data/loja.js, o QR Code já recebe pagamentos, mas a
  confirmação é manual ("Já fiz o pagamento"). Para confirmação automática, usar um
  gateway (Mercado Pago, Asaas, Pagar.me, Efí) com webhook no servidor.
- Cartão: é um formulário de demonstração, nenhum valor é cobrado. Para cobrar, usar o
  SDK do gateway, que envia os dados do cartão direto para ele (nunca para o seu servidor).
