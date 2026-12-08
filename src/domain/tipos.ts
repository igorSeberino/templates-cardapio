// Entidades das specs 002 e 003. Valores em centavos para não errar conta com ponto flutuante.

export type Categoria = 'lanches' | 'acompanhamentos' | 'bebidas' | 'sobremesas';

/** Camada do desenho do lanche (DESIGN.md §8). */
export type Camada =
  | 'pao-topo'
  | 'pao-base'
  | 'carne'
  | 'carne-vegetal'
  | 'queijo'
  | 'cheddar'
  | 'bacon'
  | 'alface'
  | 'tomate'
  | 'cebola'
  | 'picles'
  | 'ovo'
  | 'molho';

/** Silhueta dos itens que não são lanche. */
export type Silhueta = 'batata' | 'aneis' | 'lata' | 'copo' | 'milkshake' | 'brownie';

export interface Adicional {
  id: string;
  nome: string;
  precoCentavos: number;
  /** Tempo extra de preparo, em minutos (spec 003 US2.1). */
  minutosExtra: number;
  /** Camada que o adicional põe no desenho do lanche. */
  camada?: Camada;
}

export interface ItemCardapio {
  id: string;
  nome: string;
  descricao: string;
  categoria: Categoria;
  precoCentavos: number;
  /** Tempo médio de preparo, em minutos (R10). */
  minutosPreparo: number;
  adicionais: Adicional[];
  /** Lanche: camadas de cima para baixo. */
  camadas?: Camada[];
  silhueta?: Silhueta;
}

export interface LinhaPedido {
  /** Chave da linha: item + adicionais + observação (spec 002, casos de borda). */
  chave: string;
  itemId: string;
  adicionalIds: string[];
  quantidade: number;
  observacao: string;
}

export const ETAPAS = ['enviado', 'confirmado', 'preparando', 'pronto', 'entregue'] as const;
export type Etapa = (typeof ETAPAS)[number];

export const ROTULO_ETAPA: Record<Etapa, string> = {
  enviado: 'Enviado',
  confirmado: 'Confirmado pela cozinha',
  preparando: 'Preparando',
  pronto: 'Pronto',
  entregue: 'Entregue na mesa',
};
