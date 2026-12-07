// Estado do template 1: comanda da mesa, cozinha simulada e relógio de apresentação (D2, D5).
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { avancar, avancarEtapa, criarCozinha, enviarPedido, type Cozinha } from '../../domain/cozinha';
import { adicionarLinha, minutosPedido, mudarQuantidade, removerLinha, totalPedido } from '../../domain/pedido';
import type { LinhaPedido } from '../../domain/tipos';
import { buscarItem } from './cardapio';

export type ModoRelogio = 'acelerado' | 'real';

/** Minutos simulados por segundo real (D5: 1 minuto = 1 segundo). */
export const VELOCIDADE: Record<ModoRelogio, number> = { acelerado: 1, real: 1 / 60 };

interface Persistido {
  linhas: LinhaPedido[];
  cozinha: Cozinha;
  modo: ModoRelogio;
  pausado: boolean;
}

const CHAVE = 'chapa41:v1';

function carregar(): Persistido | null {
  try {
    const bruto = window.sessionStorage.getItem(CHAVE);
    return bruto ? (JSON.parse(bruto) as Persistido) : null;
  } catch {
    return null;
  }
}

interface Chapa41Contexto {
  mesa: number;
  linhas: LinhaPedido[];
  cozinha: Cozinha;
  modo: ModoRelogio;
  pausado: boolean;
  total: number;
  minutos: number;
  adicionar: (linha: Omit<LinhaPedido, 'chave'>) => void;
  alterarQuantidade: (chave: string, quantidade: number) => void;
  remover: (chave: string) => void;
  enviar: () => number | null;
  alternarPausa: () => void;
  alternarModo: () => void;
  proximaEtapa: (numero: number) => void;
}

const Contexto = createContext<Chapa41Contexto | null>(null);

export function useChapa41(): Chapa41Contexto {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error('useChapa41 fora do Chapa41Provider');
  return ctx;
}

interface Props {
  mesa: number;
  children: ReactNode;
  /** Testes desligam o relógio e injetam a cozinha. */
  relogioAtivo?: boolean;
  cozinhaInicial?: Cozinha;
  persistir?: boolean;
}

export function Chapa41Provider({ mesa, children, relogioAtivo = true, cozinhaInicial, persistir = true }: Props) {
  const salvo = useMemo(() => (persistir ? carregar() : null), [persistir]);
  const [linhas, setLinhas] = useState<LinhaPedido[]>(salvo?.linhas ?? []);
  const [cozinha, setCozinha] = useState<Cozinha>(cozinhaInicial ?? salvo?.cozinha ?? criarCozinha());
  const [modo, setModo] = useState<ModoRelogio>(salvo?.modo ?? 'acelerado');
  const [pausado, setPausado] = useState<boolean>(salvo?.pausado ?? false);
  const ultimo = useRef<number | null>(null);

  useEffect(() => {
    if (!persistir) return;
    const dado: Persistido = { linhas, cozinha, modo, pausado };
    window.sessionStorage.setItem(CHAVE, JSON.stringify(dado));
  }, [linhas, cozinha, modo, pausado, persistir]);

  useEffect(() => {
    if (!relogioAtivo || pausado) {
      ultimo.current = null;
      return;
    }
    const id = window.setInterval(() => {
      const agora = performance.now();
      const antes = ultimo.current ?? agora;
      ultimo.current = agora;
      const segundos = Math.min((agora - antes) / 1000, 5);
      if (segundos > 0) setCozinha((c) => avancar(c, segundos * VELOCIDADE[modo]));
    }, 250);
    return () => window.clearInterval(id);
  }, [relogioAtivo, pausado, modo]);

  const enviar = useCallback((): number | null => {
    if (linhas.length === 0) return null;
    const r = enviarPedido(cozinha, {
      mesa,
      minutos: minutosPedido(linhas, buscarItem),
      linhas,
      totalCentavos: totalPedido(linhas, buscarItem),
    });
    setCozinha(r.cozinha);
    setLinhas([]);
    return r.numero;
  }, [cozinha, linhas, mesa]);

  const valor: Chapa41Contexto = {
    mesa,
    linhas,
    cozinha,
    modo,
    pausado,
    total: totalPedido(linhas, buscarItem),
    minutos: minutosPedido(linhas, buscarItem),
    adicionar: (linha) => setLinhas((ls) => adicionarLinha(ls, linha)),
    alterarQuantidade: (chave, q) => setLinhas((ls) => mudarQuantidade(ls, chave, q)),
    remover: (chave) => setLinhas((ls) => removerLinha(ls, chave)),
    enviar,
    alternarPausa: () => setPausado((p) => !p),
    alternarModo: () => setModo((m) => (m === 'acelerado' ? 'real' : 'acelerado')),
    proximaEtapa: (numero) => setCozinha((c) => avancarEtapa(c, numero)),
  };

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}
