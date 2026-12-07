// Spec 001 · R3, R4, D7: três templates; só o primeiro está construído.
export interface TemplateCardapio {
  id: string;
  nome: string;
  tipo: string;
  disponivel: boolean;
}

export const TEMPLATES: TemplateCardapio[] = [
  { id: 'chapa-41', nome: 'Chapa 41', tipo: 'Hamburgueria', disponivel: true },
  { id: 'template-2', nome: 'Template 2', tipo: 'Em desenvolvimento', disponivel: false },
  { id: 'template-3', nome: 'Template 3', tipo: 'Em desenvolvimento', disponivel: false },
];
