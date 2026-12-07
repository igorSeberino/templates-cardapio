// DESIGN.md §8: o lanche desenhado em camadas a partir dos dados; os demais itens, por silhueta.
import type { Camada, ItemCardapio, Silhueta } from '../../domain/tipos';

const CONTORNO = '#1D1C18';

interface Estilo {
  altura: number;
  cor: string;
  largura: number;
  forma?: 'cupula' | 'base' | 'onda' | 'escorre' | 'ovo' | 'bolinhas';
}

const CAMADAS: Record<Camada, Estilo> = {
  'pao-topo': { altura: 24, cor: '#D99A4E', largura: 96, forma: 'cupula' },
  'pao-base': { altura: 12, cor: '#D99A4E', largura: 96, forma: 'base' },
  carne: { altura: 10, cor: '#5B3523', largura: 102 },
  'carne-vegetal': { altura: 10, cor: '#9A7440', largura: 100 },
  queijo: { altura: 5, cor: '#F5C84C', largura: 104, forma: 'escorre' },
  cheddar: { altura: 5, cor: '#E8882A', largura: 104, forma: 'escorre' },
  bacon: { altura: 5, cor: '#B4472E', largura: 106, forma: 'onda' },
  alface: { altura: 6, cor: '#6FA544', largura: 108, forma: 'onda' },
  tomate: { altura: 5, cor: '#D2452F', largura: 98 },
  cebola: { altura: 4, cor: '#EBD9B4', largura: 100 },
  picles: { altura: 4, cor: '#7C9A3A', largura: 90, forma: 'bolinhas' },
  ovo: { altura: 6, cor: '#FFF8EA', largura: 98, forma: 'ovo' },
  molho: { altura: 3, cor: '#EFD58A', largura: 100 },
};

/** Camadas do lanche com os adicionais escolhidos (a carne extra entra junto das outras carnes). */
export function camadasComAdicionais(item: ItemCardapio, adicionalIds: string[]): Camada[] {
  const base = [...(item.camadas ?? [])];
  for (const ad of item.adicionais) {
    if (!adicionalIds.includes(ad.id) || !ad.camada) continue;
    const i = ad.camada === 'carne' ? base.indexOf('carne') : 1;
    base.splice(i < 0 ? 1 : i, 0, ad.camada);
  }
  return base;
}

function onda(x: number, y: number, w: number, h: number): string {
  const passos = 8;
  const dx = w / passos;
  let d = `M${x} ${y + h / 2}`;
  for (let i = 0; i < passos; i++) {
    const cx = x + dx * i + dx / 2;
    d += ` Q${cx} ${i % 2 ? y + h + 2 : y - 2} ${x + dx * (i + 1)} ${y + h / 2}`;
  }
  return d;
}

function Pilha({ camadas }: { camadas: Camada[] }) {
  const LARGURA = 120;
  const total = camadas.reduce((s, c) => s + CAMADAS[c].altura + 1, 0);
  const escala = Math.min(1, 78 / total);
  let y = (90 - total * escala) / 2;
  return (
    <g transform={`translate(${(LARGURA - LARGURA * escala) / 2} 0) scale(${escala} 1)`}>
      {camadas.map((c, i) => {
        const e = CAMADAS[c];
        const x = (LARGURA - e.largura) / 2;
        const h = e.altura * escala;
        const topo = y;
        y += (e.altura + 1) * escala;
        const chave = `${c}-${i}`;
        switch (e.forma) {
          case 'cupula':
            return (
              <g key={chave} data-camada={c}>
                <path
                  d={`M${x} ${topo + h} Q${x} ${topo} ${LARGURA / 2} ${topo} Q${x + e.largura} ${topo} ${x + e.largura} ${topo + h} Z`}
                  fill={e.cor}
                  stroke={CONTORNO}
                  strokeWidth={2}
                />
                {[30, 46, 60, 74, 88].map((sx, k) => (
                  <ellipse key={sx} cx={sx} cy={topo + h * (k % 2 ? 0.35 : 0.55)} rx={2.4} ry={1.2} fill="#FFF3D6" />
                ))}
              </g>
            );
          case 'base':
            return <rect key={chave} data-camada={c} x={x} y={topo} width={e.largura} height={h} rx={5} fill={e.cor} stroke={CONTORNO} strokeWidth={2} />;
          case 'onda':
            return <path key={chave} data-camada={c} d={onda(x, topo, e.largura, h)} fill="none" stroke={e.cor} strokeWidth={h + 1} strokeLinecap="round" />;
          case 'escorre':
            return (
              <path
                key={chave}
                data-camada={c}
                d={`M${x} ${topo} H${x + e.largura} V${topo + h} L${x + e.largura - 14} ${topo + h} L${x + e.largura - 20} ${topo + h + 6} L${x + e.largura - 26} ${topo + h} L${x + 30} ${topo + h} L${x + 24} ${topo + h + 5} L${x + 18} ${topo + h} H${x} Z`}
                fill={e.cor}
                stroke={CONTORNO}
                strokeWidth={1.5}
                strokeLinejoin="round"
              />
            );
          case 'ovo':
            return (
              <g key={chave} data-camada={c}>
                <rect x={x} y={topo} width={e.largura} height={h} rx={h / 2} fill={e.cor} stroke={CONTORNO} strokeWidth={1.5} />
                <ellipse cx={LARGURA / 2} cy={topo + h / 2} rx={12} ry={h / 2} fill="#F0B23A" />
              </g>
            );
          case 'bolinhas':
            return (
              <g key={chave} data-camada={c}>
                {[24, 40, 56, 72, 88].map((cx) => (
                  <ellipse key={cx} cx={cx + 4} cy={topo + h / 2} rx={6} ry={h / 2} fill={e.cor} stroke={CONTORNO} strokeWidth={1} />
                ))}
              </g>
            );
          default:
            return <rect key={chave} data-camada={c} x={x} y={topo} width={e.largura} height={h} rx={h / 2} fill={e.cor} stroke={CONTORNO} strokeWidth={2} />;
        }
      })}
    </g>
  );
}

function Silhuetas({ tipo }: { tipo: Silhueta }) {
  const s = { stroke: CONTORNO, strokeWidth: 2, strokeLinejoin: 'round' as const };
  switch (tipo) {
    case 'batata':
      return (
        <g>
          {[42, 50, 58, 66, 74].map((x, i) => (
            <rect key={x} x={x} y={14 + (i % 2) * 6} width={7} height={40} rx={2} fill="#F2C14E" {...s} />
          ))}
          <path d="M34 40 H86 L80 80 H40 Z" fill="#A3341B" {...s} />
        </g>
      );
    case 'aneis':
      return (
        <g fill="none">
          <ellipse cx={46} cy={52} rx={22} ry={18} stroke="#C98A3A" strokeWidth={10} />
          <ellipse cx={76} cy={40} rx={20} ry={16} stroke="#D99A4E" strokeWidth={10} />
          <ellipse cx={46} cy={52} rx={27} ry={23} stroke={CONTORNO} strokeWidth={2} />
          <ellipse cx={76} cy={40} rx={25} ry={21} stroke={CONTORNO} strokeWidth={2} />
        </g>
      );
    case 'lata':
      return (
        <g>
          <rect x={44} y={14} width={32} height={64} rx={6} fill="#14453A" {...s} />
          <rect x={44} y={34} width={32} height={20} fill="#F0B23A" {...s} />
        </g>
      );
    case 'copo':
      return (
        <g>
          <path d="M38 16 H82 L76 80 H44 Z" fill="#E6EFC4" {...s} />
          <circle cx={70} cy={18} r={9} fill="#9DC34A" {...s} />
        </g>
      );
    case 'milkshake':
      return (
        <g>
          <path d="M40 30 Q60 10 80 30 Z" fill="#FFF8EA" {...s} />
          <path d="M40 30 H80 L74 82 H46 Z" fill="#C98A3A" {...s} />
          <path d="M66 6 L60 30" stroke="#A3341B" strokeWidth={4} />
        </g>
      );
    case 'brownie':
      return (
        <g>
          <rect x={28} y={46} width={64} height={28} rx={3} fill="#4A2A1C" {...s} />
          <circle cx={60} cy={40} r={14} fill="#FFF8EA" {...s} />
        </g>
      );
  }
}

interface Props {
  item: ItemCardapio;
  adicionalIds?: string[];
  className?: string;
}

/** Desenho decorativo: o nome do item já está no texto ao lado. */
export function Desenho({ item, adicionalIds = [], className }: Props) {
  return (
    <svg className={className} viewBox="0 0 120 90" aria-hidden="true" focusable="false">
      {item.camadas ? (
        <Pilha camadas={camadasComAdicionais(item, adicionalIds)} />
      ) : item.silhueta ? (
        <Silhuetas tipo={item.silhueta} />
      ) : null}
    </svg>
  );
}
