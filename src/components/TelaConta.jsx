import { useState } from 'react';

const VAZIO = { nome: '', email: '', telefone: '', endereco: '', senha: '' };

export default function TelaConta({ onCriar, onEntrar, onPular }) {
  const [aba, setAba] = useState('criar');
  const [dados, setDados] = useState(VAZIO);
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  const criando = aba === 'criar';
  const mudar = (e) => setDados((d) => ({ ...d, [e.target.name]: e.target.value }));

  function trocarAba(nova) {
    setAba(nova);
    setErro('');
  }

  function validar() {
    if (criando && dados.nome.trim().length < 2) return 'Informe seu nome.';
    if (!/^\S+@\S+\.\S+$/.test(dados.email)) return 'Informe um e-mail válido.';
    if (criando && dados.telefone.replace(/\D/g, '').length < 10) return 'Informe um telefone com DDD.';
    if (dados.senha.length < 6) return 'A senha precisa ter pelo menos 6 caracteres.';
    return '';
  }

  async function enviar(e) {
    e.preventDefault();
    const problema = validar();
    if (problema) return setErro(problema);

    setEnviando(true);
    try {
      if (criando) await onCriar(dados);
      else await onEntrar(dados.email, dados.senha);
    } catch (falha) {
      setErro(falha.message);
      setEnviando(false);
    }
  }

  return (
    <div className="conta">
      <div className="conta__visual">
        <img src="/img/hero-praia.jpg" alt="" />
        <div className="conta__visual-texto">
          <img src="/img/logo-globo.png" alt="" className="conta__logo" width="56" height="56" />
          <p>O sabor da praia, entregue na sua porta.</p>
        </div>
      </div>

      <div className="conta__painel">
        <div className="conta__caixa">
          <h1>{criando ? 'Crie sua conta' : 'Que bom te ver de volta'}</h1>
          <p className="conta__subtitulo">
            {criando
              ? 'Salve seus dados uma vez e peça em poucos toques nas próximas vezes.'
              : 'Entre com o e-mail e a senha que você cadastrou.'}
          </p>

          <div className="abas" role="tablist" aria-label="Acesso">
            <button type="button" role="tab" aria-selected={criando} className="aba" onClick={() => trocarAba('criar')}>
              Criar conta
            </button>
            <button type="button" role="tab" aria-selected={!criando} className="aba" onClick={() => trocarAba('entrar')}>
              Entrar
            </button>
            <span className={`abas__indicador ${criando ? '' : 'abas__indicador--direita'}`} aria-hidden="true" />
          </div>

          <form className="formulario" onSubmit={enviar} noValidate key={aba}>
            <div className="formulario__campos etapa-entrar">
              {criando && (
                <label>
                  Nome completo
                  <input name="nome" autoComplete="name" value={dados.nome} onChange={mudar} />
                </label>
              )}
              <label>
                E-mail
                <input name="email" type="email" autoComplete="email" value={dados.email} onChange={mudar} />
              </label>
              {criando && (
                <label>
                  Telefone (WhatsApp)
                  <input name="telefone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(21) 90000-0000" value={dados.telefone} onChange={mudar} />
                </label>
              )}
              {criando && (
                <label>
                  Endereço de entrega <span className="opcional">(opcional)</span>
                  <input name="endereco" autoComplete="street-address" placeholder="Rua, número, bairro e cidade" value={dados.endereco} onChange={mudar} />
                </label>
              )}
              <label>
                Senha
                <input name="senha" type="password" autoComplete={criando ? 'new-password' : 'current-password'} value={dados.senha} onChange={mudar} />
              </label>
            </div>

            <p className="formulario__erro" role="alert">{erro}</p>

            <button type="submit" className="botao botao--primario botao--grande botao--largo" disabled={enviando}>
              {enviando ? <span className="girando" aria-hidden="true" /> : null}
              {criando ? 'Criar conta' : 'Entrar'}
            </button>
          </form>

          <button type="button" className="conta__pular" onClick={onPular}>
            Ver os produtos sem conta
          </button>
        </div>
      </div>
    </div>
  );
}
