import { useEffect } from 'react';

// Faz os elementos com a classe "revelar" aparecerem suavemente ao rolar a página.
export function useRevelar(ativo = true) {
  useEffect(() => {
    if (!ativo) return;
    const elementos = document.querySelectorAll('.revelar:not(.visivel)');

    if (!('IntersectionObserver' in window)) {
      elementos.forEach((el) => el.classList.add('visivel'));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [ativo]);
}
