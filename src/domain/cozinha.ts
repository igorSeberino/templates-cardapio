// Cozinha simulada (D2, D3, D6 · spec 003). Funções puras sobre um estado serializável.
//
// Modelo: uma fila única, por ordem de envio, e CHAPAS chapas. A cada minuto simulado a cozinha
// consome CHAPAS minutos de preparo, sempre do primeiro pedido da fila que ainda não terminou.
// Assim o pedido termina quando a carga à frente dele e a dele mesmo foram consumidas, o que dá a
// espera da spec 003 US2.2: ⌈(carga à frente + preparo do pedido) / CHAPAS⌉.

import type { Etapa, LinhaPedido } from './tipos';

export const CHAPAS = 2;
export const MINUTOS_CONFIRMACAO = 1; // spec 003 US3.3
export const MINUTOS_ENTREGA = 2; // spec 003 US3.3
/** Abaixo desta carga a cozinha recebe pedidos fictícios de outras mesas (spec 003 US4.3). */
export const CARGA_MINIMA_FICTICIA = 24;
export const INTERVALO_CHEGADA = 4;

const EPS = 1e-9;

export interface PedidoCozinha {
  numero: number;
  mesa: number;
  doCliente: boolean;
  minutosTotal: number;
  restante: number;
  enviadoEm: number;
  prontoEm?: number;
  linhas?: LinhaPedido[];
  totalCentavos?: number;
}

export interface Cozinha {
  minuto: number;
  proximoNumero: number;
  pedidos: PedidoCozinha[];
  proximaChegada: number;
  ciclo: number;
}

const FICTICIOS_MINUTOS = [9, 14, 6, 11, 8];
const FICTICIOS_MESAS = [2, 11, 4, 8, 15, 6];

/** Estado inicial: 3 pedidos de outras mesas somando 30 min de preparo. */
export function criarCozinha(pedidosIniciais: Array<{ mesa: number; minutos: number }> = [
  { mesa: 3, minutos: 12 },
  { mesa: 9, minutos: 8 },
  { mesa: 5, minutos: 10 },
]): Cozinha {
  let numero = 1040;
  return {
    minuto: 0,
    proximoNumero: numero + pedidosIniciais.length,
    pedidos: pedidosIniciais.map((p) => ({
      numero: numero++,
      mesa: p.mesa,
      doCliente: false,
      minutosTotal: p.minutos,
      restante: p.minutos,
      enviadoEm: 0,
    })),
    proximaChegada: INTERVALO_CHEGADA,
    ciclo: 0,
  };
}

function arredondarParaCima(minutos: number): number {
  return Math.max(0, Math.ceil(minutos - EPS));
}

export function esperaMinutos(cargaAFrente: number, preparo: number): number {
  return arredondarParaCima((cargaAFrente + preparo) / CHAPAS);
}

function pendentes(cozinha: Cozinha): PedidoCozinha[] {
  return cozinha.pedidos.filter((p) => p.restante > EPS);
}

export function cargaTotal(cozinha: Cozinha): number {
  return pendentes(cozinha).reduce((s, p) => s + p.restante, 0);
}

function indice(cozinha: Cozinha, numero: number): number {
  return cozinha.pedidos.findIndex((p) => p.numero === numero);
}

export function buscarPedido(cozinha: Cozinha, numero: number): PedidoCozinha | undefined {
  return cozinha.pedidos.find((p) => p.numero === numero);
}

export function aFrente(cozinha: Cozinha, numero: number): PedidoCozinha[] {
  const i = indice(cozinha, numero);
  if (i < 0) return [];
  return cozinha.pedidos.slice(0, i).filter((p) => p.restante > EPS);
}

export function cargaAFrente(cozinha: Cozinha, numero: number): number {
  return aFrente(cozinha, numero).reduce((s, p) => s + p.restante, 0);
}

/** Estimativa antes de enviar: o pedido entraria no fim da fila (spec 002 US3.3). */
export function esperaSeEnviar(cozinha: Cozinha, preparo: number): number {
  return esperaMinutos(cargaTotal(cozinha), preparo);
}

/** Espera restante do pedido, em minutos inteiros (spec 003 US2.2, US2.4). */
export function esperaDoPedido(cozinha: Cozinha, numero: number): number {
  const p = buscarPedido(cozinha, numero);
  if (!p || p.restante <= EPS) return 0;
  return esperaMinutos(cargaAFrente(cozinha, numero), p.restante);
}

function momentoPronto(p: PedidoCozinha): number | undefined {
  if (p.prontoEm === undefined) return undefined;
  // Um pedido não aparece pronto antes de confirmado: as etapas seguem a ordem (US3.1).
  return Math.max(p.prontoEm, p.enviadoEm + MINUTOS_CONFIRMACAO);
}

export function etapaDoPedido(cozinha: Cozinha, numero: number): Etapa {
  const p = buscarPedido(cozinha, numero);
  if (!p) return 'enviado';
  const pronto = momentoPronto(p);
  if (pronto !== undefined && cozinha.minuto + EPS >= pronto) {
    return cozinha.minuto + EPS >= pronto + MINUTOS_ENTREGA ? 'entregue' : 'pronto';
  }
  if (cozinha.minuto + EPS < p.enviadoEm + MINUTOS_CONFIRMACAO) return 'enviado';
  return cargaAFrente(cozinha, numero) <= EPS ? 'preparando' : 'confirmado';
}

export function enviarPedido(
  cozinha: Cozinha,
  envio: { mesa: number; minutos: number; linhas?: LinhaPedido[]; totalCentavos?: number; doCliente?: boolean },
): { cozinha: Cozinha; numero: number } {
  const numero = cozinha.proximoNumero;
  const pedido: PedidoCozinha = {
    numero,
    mesa: envio.mesa,
    doCliente: envio.doCliente ?? true,
    minutosTotal: envio.minutos,
    restante: envio.minutos,
    enviadoEm: cozinha.minuto,
    ...(envio.linhas ? { linhas: envio.linhas } : {}),
    ...(envio.totalCentavos !== undefined ? { totalCentavos: envio.totalCentavos } : {}),
  };
  return {
    numero,
    cozinha: { ...cozinha, proximoNumero: numero + 1, pedidos: [...cozinha.pedidos, pedido] },
  };
}

/** Avança o relógio da cozinha em `dt` minutos simulados. */
export function avancar(cozinha: Cozinha, dt: number): Cozinha {
  if (dt <= 0) return cozinha;
  let capacidade = CHAPAS * dt;
  let consumido = 0;
  const pedidos = cozinha.pedidos.map((p) => {
    if (p.restante <= EPS || capacidade <= EPS) return p;
    const uso = Math.min(p.restante, capacidade);
    capacidade -= uso;
    consumido += uso;
    const restante = p.restante - uso <= EPS ? 0 : p.restante - uso;
    return restante === 0
      ? { ...p, restante, prontoEm: cozinha.minuto + consumido / CHAPAS }
      : { ...p, restante };
  });

  let proxima: Cozinha = { ...cozinha, minuto: cozinha.minuto + dt, pedidos };

  // Pedidos fictícios prontos saem do trilho; os do cliente ficam para o acompanhamento.
  proxima.pedidos = proxima.pedidos.filter((p) => p.doCliente || p.restante > EPS);

  while (proxima.minuto + EPS >= proxima.proximaChegada) {
    const chegada = proxima.proximaChegada;
    proxima = { ...proxima, proximaChegada: chegada + INTERVALO_CHEGADA };
    if (cargaTotal(proxima) < CARGA_MINIMA_FICTICIA) {
      const c = proxima.ciclo;
      const r = enviarPedido(proxima, {
        mesa: FICTICIOS_MESAS[c % FICTICIOS_MESAS.length] ?? 2,
        minutos: FICTICIOS_MINUTOS[c % FICTICIOS_MINUTOS.length] ?? 8,
        doCliente: false,
      });
      proxima = { ...r.cozinha, ciclo: c + 1 };
    }
  }
  return proxima;
}

/** Controle de apresentação: roda a simulação até a etapa do pedido mudar (spec 003 US4.2). */
export function avancarEtapa(cozinha: Cozinha, numero: number, passo = 0.1): Cozinha {
  const inicial = etapaDoPedido(cozinha, numero);
  if (inicial === 'entregue') return cozinha;
  let atual = cozinha;
  for (let i = 0; i < 5000; i++) {
    atual = avancar(atual, passo);
    if (etapaDoPedido(atual, numero) !== inicial) return atual;
  }
  return atual;
}
