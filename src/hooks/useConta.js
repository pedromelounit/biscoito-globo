import { useState } from 'react';

// ATENÇÃO: conta salva só no navegador, para demonstração.
// Em produção, cadastro e login precisam de um servidor (ex.: Firebase, Supabase ou API própria).
const CHAVE_USUARIO = 'bg:usuario';
const CHAVE_SESSAO = 'bg:sessao';

const ler = (chave) => {
  try { return JSON.parse(localStorage.getItem(chave)); } catch { return null; }
};
const gravar = (chave, valor) => {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* armazenamento indisponível */ }
};

async function hash(texto) {
  const dados = new TextEncoder().encode(texto);
  const resultado = await crypto.subtle.digest('SHA-256', dados);
  return [...new Uint8Array(resultado)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const semSenha = ({ senhaHash, ...perfil }) => perfil;

export function useConta() {
  const [conta, setConta] = useState(() => {
    const usuario = ler(CHAVE_USUARIO);
    return usuario && ler(CHAVE_SESSAO) ? semSenha(usuario) : null;
  });
  const [visitante, setVisitante] = useState(false);

  async function criar({ nome, email, telefone, endereco, senha }) {
    const usuario = {
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      telefone: telefone.trim(),
      endereco: endereco.trim(),
      senhaHash: await hash(senha)
    };
    gravar(CHAVE_USUARIO, usuario);
    gravar(CHAVE_SESSAO, true);
    setConta(semSenha(usuario));
  }

  async function entrar(email, senha) {
    const usuario = ler(CHAVE_USUARIO);
    if (!usuario || usuario.email !== email.trim().toLowerCase() || usuario.senhaHash !== (await hash(senha))) {
      throw new Error('E-mail ou senha incorretos.');
    }
    gravar(CHAVE_SESSAO, true);
    setConta(semSenha(usuario));
  }

  function sair() {
    gravar(CHAVE_SESSAO, false);
    setConta(null);
    setVisitante(false);
  }

  return {
    conta,
    visitante,
    criar,
    entrar,
    sair,
    continuarSemConta: () => setVisitante(true),
    voltarParaConta: () => setVisitante(false)
  };
}
