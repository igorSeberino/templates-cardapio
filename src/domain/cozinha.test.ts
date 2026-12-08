import {
  aFrente,
  avancar,
  avancarEtapa,
  criarCozinha,
  enviarPedido,
  esperaDoPedido,
  esperaSeEnviar,
  etapaDoPedido,
  type Cozinha,
} from './cozinha';
import { ETAPAS } from './tipos';

/** Fila em estado conhecido: 30 min de carga à frente (12 + 8 + 10). */
const filaDe30 = (): Cozinha => criarCozinha();

describe('spec 003 · cozinha simulada', () => {
  it('003 US2.2 — fila à frente com 30 min e pedido de 16 min → espera de 23 min', () => {
    const { cozinha, numero } = enviarPedido(filaDe30(), { mesa: 12, minutos: 16 });
    expect(esperaDoPedido(cozinha, numero)).toBe(23);
    expect(esperaSeEnviar(filaDe30(), 16)).toBe(23);
  });

  it('003 US2.3 — conta os pedidos à frente', () => {
    const { cozinha, numero } = enviarPedido(filaDe30(), { mesa: 12, minutos: 16 });
    expect(aFrente(cozinha, numero)).toHaveLength(3);
  });

  it('003 US2.4 — a espera diminui com a cozinha e nunca fica negativa', () => {
    let { cozinha, numero } = enviarPedido(filaDe30(), { mesa: 12, minutos: 16 });
    let anterior = esperaDoPedido(cozinha, numero);
    for (let i = 0; i < 40; i++) {
      cozinha = avancar(cozinha, 1);
      const agora = esperaDoPedido(cozinha, numero);
      expect(agora).toBeLessThanOrEqual(anterior);
      expect(agora).toBeGreaterThanOrEqual(0);
      anterior = agora;
    }
    expect(anterior).toBe(0);
  });

  it('003 US2.5 — pedido pronto tem espera 0 e etapa Pronto', () => {
    let { cozinha, numero } = enviarPedido(filaDe30(), { mesa: 12, minutos: 16 });
    cozinha = avancar(cozinha, 23);
    expect(esperaDoPedido(cozinha, numero)).toBe(0);
    expect(etapaDoPedido(cozinha, numero)).toBe('pronto');
  });

  it('003 US3.1 / US3.3 — etapas em ordem, com os tempos da spec', () => {
    let { cozinha, numero } = enviarPedido(filaDe30(), { mesa: 12, minutos: 16 });
    expect(etapaDoPedido(cozinha, numero)).toBe('enviado');
    cozinha = avancar(cozinha, 1); // 1 min depois do envio
    expect(etapaDoPedido(cozinha, numero)).toBe('confirmado');
    cozinha = avancar(cozinha, 14); // carga à frente (30) consumida em 15 min
    expect(etapaDoPedido(cozinha, numero)).toBe('preparando');
    cozinha = avancar(cozinha, 8); // 16 min do pedido em 2 chapas
    expect(etapaDoPedido(cozinha, numero)).toBe('pronto');
    cozinha = avancar(cozinha, 2); // 2 min depois de pronto
    expect(etapaDoPedido(cozinha, numero)).toBe('entregue');
  });

  it('003 US3.1 — pedido rápido com fila vazia não pula a confirmação', () => {
    const vazia = criarCozinha([]);
    let { cozinha, numero } = enviarPedido(vazia, { mesa: 12, minutos: 1 });
    cozinha = avancar(cozinha, 0.6);
    expect(etapaDoPedido(cozinha, numero)).toBe('enviado');
    cozinha = avancar(cozinha, 0.5);
    expect(etapaDoPedido(cozinha, numero)).toBe('pronto');
  });

  it('003 US4.2 — avançar etapa leva o pedido à próxima etapa, até Entregue', () => {
    let { cozinha, numero } = enviarPedido(filaDe30(), { mesa: 12, minutos: 16 });
    const vistas = [etapaDoPedido(cozinha, numero)];
    for (let i = 0; i < 4; i++) {
      cozinha = avancarEtapa(cozinha, numero);
      vistas.push(etapaDoPedido(cozinha, numero));
    }
    expect(vistas).toEqual([...ETAPAS]);
  });

  it('003 US4.3 — pedidos fictícios entram na fila quando a carga cai', () => {
    let cozinha = criarCozinha();
    const numeroInicial = cozinha.proximoNumero;
    cozinha = avancar(cozinha, 20);
    expect(cozinha.proximoNumero).toBeGreaterThan(numeroInicial);
    expect(cozinha.pedidos.some((p) => !p.doCliente && p.restante > 0)).toBe(true);
  });

  it('003 borda — dois pedidos da mesma mesa: o segundo fica atrás do primeiro', () => {
    const a = enviarPedido(filaDe30(), { mesa: 12, minutos: 10 });
    const b = enviarPedido(a.cozinha, { mesa: 12, minutos: 10 });
    expect(b.numero).toBe(a.numero + 1);
    expect(aFrente(b.cozinha, b.numero).map((p) => p.numero)).toContain(a.numero);
    expect(esperaDoPedido(b.cozinha, b.numero)).toBe(25); // (30 + 10 + 10) / 2
  });
});
