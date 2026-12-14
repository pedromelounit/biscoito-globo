import { useState } from 'react';
import { useCarrinho } from './hooks/useCarrinho.js';
import { useConta } from './hooks/useConta.js';
import { useRevelar } from './hooks/useRevelar.js';
import TelaConta from './components/TelaConta.jsx';
import FaixaTopo from './components/FaixaTopo.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import Hero from './components/Hero.jsx';
import Produtos from './components/Produtos.jsx';
import ComoPedir from './components/ComoPedir.jsx';
import Revenda from './components/Revenda.jsx';
import Retirada from './components/Retirada.jsx';
import Rodape from './components/Rodape.jsx';
import BarraCarrinho from './components/BarraCarrinho.jsx';
import Checkout from './components/Checkout.jsx';
import Carrinho from './components/Carrinho.jsx';

export default function App() {
  const contaApi = useConta();
  const carrinho = useCarrinho();
  const [checkoutAberto, setCheckoutAberto] = useState(false);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);

  const mostrarTelaConta = !contaApi.conta && !contaApi.visitante;
  useRevelar(!mostrarTelaConta);

  if (mostrarTelaConta) {
    return (
      <TelaConta
        onCriar={contaApi.criar}
        onEntrar={contaApi.entrar}
        onPular={contaApi.continuarSemConta}
      />
    );
  }

  const abrirCarrinho = () => setCarrinhoAberto(true);
  const irParaCheckout = () => {
    setCarrinhoAberto(false);
    setCheckoutAberto(true);
  };

  return (
    <div className="site">
      <FaixaTopo />
      <Cabecalho
        itens={carrinho.itens}
        conta={contaApi.conta}
        onSair={contaApi.sair}
        onEntrar={contaApi.voltarParaConta}
        onAbrirCarrinho={abrirCarrinho}
      />
      <main>
        <Hero nome={contaApi.conta?.nome} />
        <Produtos carrinho={carrinho} />
        <ComoPedir />
        <Revenda />
        <Retirada />
      </main>
      <Rodape />
      <BarraCarrinho itens={carrinho.itens} total={carrinho.total} onAbrir={abrirCarrinho} />
      <Carrinho
        aberto={carrinhoAberto}
        onFechar={() => setCarrinhoAberto(false)}
        carrinho={carrinho}
        onFinalizar={irParaCheckout}
      />
      <Checkout
        aberto={checkoutAberto}
        onFechar={() => setCheckoutAberto(false)}
        onVoltarCarrinho={() => {
          setCheckoutAberto(false);
          setCarrinhoAberto(true);
        }}
        carrinho={carrinho}
        conta={contaApi.conta}
      />
    </div>
  );
}
