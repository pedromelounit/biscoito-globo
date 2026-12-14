// Configuração da loja: edite aqui preços, textos e regras.
export const PRODUTOS = [
  {
    id: 'salgado',
    nome: 'Biscoito Salgado',
    tag: 'Salgado',
    descricao: 'Saco com 25 pacotes. O clássico da orla, crocante e levinho.',
    preco: 65,
    foto: '/img/salgado.jpg',
    alt: 'Pacote e caixa do Biscoito Globo salgado'
  },
  {
    id: 'doce',
    nome: 'Biscoito Doce',
    tag: 'Doce',
    descricao: 'A versão docinha, perfeita com um mate gelado.',
    preco: 65, // TODO: confirmar o preço real do doce
    foto: '/img/doce.jpg',
    alt: 'Pacote e caixa do Biscoito Globo doce'
  }
];

export const PEDIDO_MINIMO = 100;
export const FRETE_GRATIS = 230;
export const ENDERECO_LOJA = 'Rua do Senado, 273-A — Centro, Rio de Janeiro/RJ';
export const TELEFONE_LOJA = '+552122323450';
export const HORARIO = '[HORÁRIO DE FUNCIONAMENTO]'; // TODO: colocar o horário real

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const formatar = (valor) => moeda.format(valor);
export const textoItens = (n) => (n === 1 ? '1 item' : `${n} itens`);

// ---- Pagamento ----
// Pix: com a chave real da loja, o QR Code gerado já recebe pagamentos de verdade.
export const PIX = {
  chave: 'CHAVE-PIX-DA-LOJA', // TODO: e-mail, CNPJ, telefone ou chave aleatória da loja
  nome: 'BISCOITO GLOBO',
  cidade: 'RIO DE JANEIRO'
};
export const PARCELAS_MAX = 3; // parcelas sem juros no cartão
