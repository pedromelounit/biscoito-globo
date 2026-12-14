const Base = ({ children, className = '' }) => (
  <svg className={`icone ${className}`} viewBox="0 0 24 24" aria-hidden="true">{children}</svg>
);

export const IconeCaminhao = (p) => (
  <Base {...p}><path d="M1 6h13v10H1z" /><path d="M14 10h4l3 3v3h-7z" /><circle cx="5.5" cy="18.5" r="1.8" /><circle cx="17.5" cy="18.5" r="1.8" /></Base>
);
export const IconeLoja = (p) => (
  <Base {...p}><path d="M3 9l1.5-5h15L21 9" /><path d="M4 9v11h16V9" /><path d="M9 20v-6h6v6" /></Base>
);
export const IconeCarrinho = (p) => (
  <Base {...p}><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" /></Base>
);
export const IconeMenu = (p) => <Base {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Base>;
export const IconeFechar = (p) => <Base {...p}><path d="M6 6l12 12M18 6L6 18" /></Base>;
export const IconeSeta = (p) => <Base {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Base>;
export const IconeMais = (p) => <Base {...p}><path d="M12 5v14M5 12h14" /></Base>;
export const IconeMenos = (p) => <Base {...p}><path d="M5 12h14" /></Base>;
export const IconePino = (p) => (
  <Base {...p}><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></Base>
);
export const IconeRelogio = (p) => <Base {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Base>;
