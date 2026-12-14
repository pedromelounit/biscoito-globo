// Utilitários do formulário de cartão (máscaras, bandeira e validação).

export const soDigitos = (v) => v.replace(/\D/g, '');

export function mascararNumero(valor) {
  const d = soDigitos(valor).slice(0, 19);
  return d.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function mascararValidade(valor) {
  const d = soDigitos(valor).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

export function bandeira(numero) {
  const d = soDigitos(numero);
  if (/^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|6516|6550)/.test(d)) return 'Elo';
  if (/^(606282|3841)/.test(d)) return 'Hipercard';
  if (/^3[47]/.test(d)) return 'Amex';
  if (/^(5[1-5]|2[2-7])/.test(d)) return 'Mastercard';
  if (/^4/.test(d)) return 'Visa';
  return '';
}

// Algoritmo de Luhn: confere se o número do cartão é válido
export function numeroValido(numero) {
  const d = soDigitos(numero);
  if (d.length < 13) return false;
  let soma = 0;
  let dobrar = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let n = Number(d[i]);
    if (dobrar) { n *= 2; if (n > 9) n -= 9; }
    soma += n;
    dobrar = !dobrar;
  }
  return soma % 10 === 0;
}

export function validadeValida(validade) {
  const [mes, ano] = validade.split('/').map(Number);
  if (!mes || !ano || mes > 12) return false;
  const agora = new Date();
  const fim = new Date(2000 + ano, mes, 0, 23, 59);
  return fim >= agora;
}
