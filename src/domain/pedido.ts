import type { Adicional, ItemCardapio, LinhaPedido } from './tipos';

export const QUANTIDADE_MIN = 1;
export const QUANTIDADE_MAX = 10; // spec 002 US2.5
export const OBSERVACAO_MAX = 140; // spec 002 US2.3

const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** `3490` → `R$ 34,90` (spec 002 US1.3). Troca o espaço não separável por espaço comum. */
export function formatarPreco(centavos: number): string {
  return formatador.format(centavos / 100).replace(/ /g, ' ');
}

export function limitarQuantidade(q: number): number {
  if (!Number.isFinite(q)) return QUANTIDADE_MIN;
  return Math.min(QUANTIDADE_MAX, Math.max(QUANTIDADE_MIN, Math.trunc(q)));
}

export function limitarObservacao(texto: string): string {
  return texto.slice(0, OBSERVACAO_MAX);
}

/** Acrescenta uma sugestão de um toque à observação sem repetir (spec 002 US2.4). */
export function somarSugestao(observacao: string, sugestao: string): string {
  const partes = observacao
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (partes.some((p) => p.toLowerCase() === sugestao.toLowerCase())) return observacao;
  return limitarObservacao([...partes, sugestao].join(', '));
}

function adicionaisEscolhidos(item: ItemCardapio, ids: string[]): Adicional[] {
  return item.adicionais.filter((a) => ids.includes(a.id));
}

/** (preço base + adicionais) × quantidade (spec 002 US2.2). */
export function precoLinha(item: ItemCardapio, adicionalIds: string[], quantidade: number): number {
  const extras = adicionaisEscolhidos(item, adicionalIds).reduce((s, a) => s + a.precoCentavos, 0);
  return (item.precoCentavos + extras) * quantidade;
}

/** (tempo do item + tempo dos adicionais) × quantidade (spec 003 US2.1). */
export function minutosLinha(item: ItemCardapio, adicionalIds: string[], quantidade: number): number {
  const extras = adicionaisEscolhidos(item, adicionalIds).reduce((s, a) => s + a.minutosExtra, 0);
  return (item.minutosPreparo + extras) * quantidade;
}

export function chaveLinha(itemId: string, adicionalIds: string[], observacao: string): string {
  return [itemId, [...adicionalIds].sort().join('+'), observacao.trim().toLowerCase()].join('|');
}

/** Mesma chave soma na mesma linha; chave diferente vira linha nova (spec 002, casos de borda). */
export function adicionarLinha(
  linhas: LinhaPedido[],
  nova: Omit<LinhaPedido, 'chave'>,
): LinhaPedido[] {
  const chave = chaveLinha(nova.itemId, nova.adicionalIds, nova.observacao);
  const existente = linhas.find((l) => l.chave === chave);
  if (existente) {
    return linhas.map((l) =>
      l.chave === chave ? { ...l, quantidade: limitarQuantidade(l.quantidade + nova.quantidade) } : l,
    );
  }
  return [
    ...linhas,
    {
      ...nova,
      chave,
      quantidade: limitarQuantidade(nova.quantidade),
      observacao: limitarObservacao(nova.observacao.trim()),
    },
  ];
}

export function mudarQuantidade(linhas: LinhaPedido[], chave: string, quantidade: number): LinhaPedido[] {
  return linhas.map((l) => (l.chave === chave ? { ...l, quantidade: limitarQuantidade(quantidade) } : l));
}

export function removerLinha(linhas: LinhaPedido[], chave: string): LinhaPedido[] {
  return linhas.filter((l) => l.chave !== chave);
}

type Catalogo = (id: string) => ItemCardapio | undefined;

export function totalPedido(linhas: LinhaPedido[], catalogo: Catalogo): number {
  return linhas.reduce((s, l) => {
    const item = catalogo(l.itemId);
    return item ? s + precoLinha(item, l.adicionalIds, l.quantidade) : s;
  }, 0);
}

export function minutosPedido(linhas: LinhaPedido[], catalogo: Catalogo): number {
  return linhas.reduce((s, l) => {
    const item = catalogo(l.itemId);
    return item ? s + minutosLinha(item, l.adicionalIds, l.quantidade) : s;
  }, 0);
}

export function contarItens(linhas: LinhaPedido[]): number {
  return linhas.reduce((s, l) => s + l.quantidade, 0);
}
