// Ícones de função desenhados no projeto (DESIGN.md §10), sem biblioteca.
const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round' as const,
  'aria-hidden': true,
  focusable: false,
};

export const IconeFechar = () => (
  <svg {...base}><path d="M5 5l10 10M15 5L5 15" /></svg>
);
export const IconeMais = () => (
  <svg {...base}><path d="M10 4v12M4 10h12" /></svg>
);
export const IconeMenos = () => (
  <svg {...base}><path d="M4 10h12" /></svg>
);
export const IconeVoltar = () => (
  <svg {...base}><path d="M12 4l-6 6 6 6" /></svg>
);
export const IconeLixeira = () => (
  <svg {...base}><path d="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10" /></svg>
);
