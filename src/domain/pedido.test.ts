import { buscarItem } from '../templates/chapa41/cardapio';
import { lerMesa } from './mesa';
import {
  adicionarLinha,
  formatarPreco,
  limitarObservacao,
  limitarQuantidade,
  minutosLinha,
  precoLinha,
  somarSugestao,
  totalPedido,
} from './pedido';

const smash = buscarItem('smash-41')!;

describe('spec 002 · pedido', () => {
  it('002 US1.1 — mesa=12 vira Mesa 12', () => {
    expect(lerMesa('12')).toBe(12);
  });

  it('002 US1.2 — sem número de mesa vale a Mesa 7', () => {
    expect(lerMesa(null)).toBe(7);
  });

  it('002 US1.4 — mesa inválida (texto, 0, maior que 99) vale a Mesa 7', () => {
    expect(lerMesa('abc')).toBe(7);
    expect(lerMesa('0')).toBe(7);
    expect(lerMesa('100')).toBe(7);
    expect(lerMesa('99')).toBe(99);
  });

  it('002 US1.3 — preço no formato R$ 34,90', () => {
    expect(formatarPreco(3490)).toBe('R$ 34,90');
  });

  it('002 US2.2 — (34,90 + bacon 5,00 + hambúrguer extra 9,00) × 2 = R$ 97,80', () => {
    expect(formatarPreco(precoLinha(smash, ['bacon', 'hamburguer-extra'], 2))).toBe('R$ 97,80');
  });

  it('002 US2.3 — observação limitada a 140 caracteres', () => {
    expect(limitarObservacao('x'.repeat(141))).toHaveLength(140);
  });

  it('002 US2.4 — sugestão de um toque entra na observação sem repetir', () => {
    const uma = somarSugestao('', 'Sem cebola');
    expect(uma).toBe('Sem cebola');
    const duas = somarSugestao(uma, 'Carne mal passada');
    expect(duas).toBe('Sem cebola, Carne mal passada');
    expect(somarSugestao(duas, 'Sem cebola')).toBe(duas);
  });

  it('002 US2.5 — quantidade de 1 a 10', () => {
    expect(limitarQuantidade(0)).toBe(1);
    expect(limitarQuantidade(11)).toBe(10);
    expect(limitarQuantidade(4)).toBe(4);
  });

  it('002 borda — mesmo item com adicionais diferentes vira linhas separadas; iguais somam', () => {
    let linhas = adicionarLinha([], { itemId: 'smash-41', adicionalIds: ['bacon'], quantidade: 1, observacao: '' });
    linhas = adicionarLinha(linhas, { itemId: 'smash-41', adicionalIds: [], quantidade: 1, observacao: '' });
    expect(linhas).toHaveLength(2);
    linhas = adicionarLinha(linhas, { itemId: 'smash-41', adicionalIds: ['bacon'], quantidade: 2, observacao: '' });
    expect(linhas).toHaveLength(2);
    expect(linhas[0]!.quantidade).toBe(3);
    expect(totalPedido(linhas, buscarItem)).toBe((3490 + 500) * 3 + 3490);
  });

  it('003 US2.1 — tempo do item = (tempo do item + adicionais) × quantidade', () => {
    // Smash 41: 10 min; bacon +2; hambúrguer extra +3 → 15 × 2 = 30.
    expect(minutosLinha(smash, ['bacon', 'hamburguer-extra'], 2)).toBe(30);
  });
});
