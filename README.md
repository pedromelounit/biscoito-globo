# Biscoito Globo – Redesign Conceitual

Redesign conceitual de uma loja online para o Biscoito Globo, com conta de cliente, carrinho e pagamento simulado.

> ⚠️ Projeto de portfólio, sem vínculo com a marca. Este não é o site oficial.

🔗 **Acesse:** https://pedromelounit.github.io/biscoito-globo/

## Funcionalidades
- Criação de conta e login, com validação dos campos
- Catálogo de produtos (salgado e doce) com carrinho de compras
- Regras de pedido: pedido mínimo de R$ 100 e entrega grátis acima de R$ 230
- Pagamento simulado por Pix e cartão
- Opções de retirada e de revenda
- Layout responsivo (computador e celular)

## Tecnologias
- React
- Vite
- JavaScript
- CSS

## Estrutura
- `src/components` → componentes da interface (cabeçalho, hero, tela de conta…)
- `src/hooks` → hooks personalizados
- `src/data` → dados dos produtos
- `src/utils` → funções de pagamento (Pix e cartão)
- `public/img` → imagens

## Como rodar
```bash
npm install
npm run dev
```

## Como publicar
```bash
npm run build
```
O build vai para a pasta `docs`, publicada pelo GitHub Pages.

## Autor
**Pedro Melo** – Estudante de Ciência da Computação (Unit)
[@dev.pmelo](https://instagram.com/dev.pmelo)
