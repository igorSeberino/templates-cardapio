// Spec 002 US2: personalizar um item (adicionais, quantidade, observação).
import { useEffect, useId, useRef, useState } from 'react';
import {
  OBSERVACAO_MAX,
  QUANTIDADE_MAX,
  QUANTIDADE_MIN,
  formatarPreco,
  limitarObservacao,
  limitarQuantidade,
  minutosLinha,
  precoLinha,
  somarSugestao,
} from '../../domain/pedido';
import type { ItemCardapio } from '../../domain/tipos';
import { SUGESTOES_OBSERVACAO } from './cardapio';
import { Desenho } from './Desenho';
import { useChapa41 } from './estado';
import { IconeFechar, IconeMais, IconeMenos } from './icones';

interface Props {
  item: ItemCardapio;
  aoFechar: () => void;
}

export function ItemFolha({ item, aoFechar }: Props) {
  const { adicionar } = useChapa41();
  const [adicionais, setAdicionais] = useState<string[]>([]);
  const [quantidade, setQuantidade] = useState(1);
  const [observacao, setObservacao] = useState('');
  const titulo = useId();
  const contador = useId();
  const folha = useRef<HTMLDivElement>(null);
  const ehLanche = item.categoria === 'lanches';

  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null;
    folha.current?.focus();
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
    };
    document.addEventListener('keydown', aoTeclar);
    document.body.classList.add('sem-rolagem');
    return () => {
      document.removeEventListener('keydown', aoTeclar);
      document.body.classList.remove('sem-rolagem');
      anterior?.focus?.();
    };
  }, [aoFechar]);

  const alternar = (id: string) =>
    setAdicionais((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  const confirmar = () => {
    adicionar({ itemId: item.id, adicionalIds: adicionais, quantidade, observacao });
    aoFechar();
  };

  const total = precoLinha(item, adicionais, quantidade);
  const minutos = minutosLinha(item, adicionais, 1);

  return (
    <div className="veu" onClick={aoFechar}>
      <div
        ref={folha}
        className="folha"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titulo}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="botao-icone folha__fechar" onClick={aoFechar} aria-label="Fechar">
          <IconeFechar />
        </button>
        <Desenho item={item} adicionalIds={adicionais} className="folha__desenho" />
        <h2 id={titulo} className="folha__titulo">{item.nome}</h2>
        <p className="folha__descricao">{item.descricao}</p>
        <p className="folha__meta">
          <span>{formatarPreco(item.precoCentavos)}</span>
          <span>{minutos} min de preparo</span>
        </p>

        {item.adicionais.length > 0 && (
          <fieldset className="grupo">
            <legend className="grupo__titulo">{ehLanche ? 'Adicionais' : 'Opções'}</legend>
            {item.adicionais.map((a) => (
              <label key={a.id} className="opcao">
                <input type="checkbox" checked={adicionais.includes(a.id)} onChange={() => alternar(a.id)} />
                <span className="opcao__nome">{a.nome}</span>
                <span className="opcao__preco">{a.precoCentavos > 0 ? `+ ${formatarPreco(a.precoCentavos)}` : 'sem custo'}</span>
              </label>
            ))}
          </fieldset>
        )}

        <div className="grupo">
          <label className="grupo__titulo" htmlFor={`${titulo}-obs`}>Observação</label>
          {ehLanche && (
            <div className="sugestoes" role="group" aria-label="Sugestões de observação">
              {SUGESTOES_OBSERVACAO.map((s) => (
                <button key={s} type="button" className="chip" onClick={() => setObservacao((o) => somarSugestao(o, s))}>
                  {s}
                </button>
              ))}
            </div>
          )}
          <textarea
            id={`${titulo}-obs`}
            className="campo"
            rows={2}
            maxLength={OBSERVACAO_MAX}
            placeholder={ehLanche ? 'Ex.: tirar o tomate' : 'Ex.: com gelo e limão'}
            value={observacao}
            aria-describedby={contador}
            onChange={(e) => setObservacao(limitarObservacao(e.target.value))}
          />
          <p id={contador} className="contador">{OBSERVACAO_MAX - observacao.length} caracteres restantes</p>
        </div>

        <div className="folha__acoes">
          <div className="quantidade" role="group" aria-label="Quantidade">
            <button
              type="button"
              className="botao-icone"
              aria-label="Diminuir quantidade"
              disabled={quantidade <= QUANTIDADE_MIN}
              onClick={() => setQuantidade((q) => limitarQuantidade(q - 1))}
            >
              <IconeMenos />
            </button>
            <output aria-live="polite" aria-label="Quantidade">{quantidade}</output>
            <button
              type="button"
              className="botao-icone"
              aria-label="Aumentar quantidade"
              disabled={quantidade >= QUANTIDADE_MAX}
              onClick={() => setQuantidade((q) => limitarQuantidade(q + 1))}
            >
              <IconeMais />
            </button>
          </div>
          <button type="button" className="botao-principal" onClick={confirmar}>
            Adicionar <span className="num" data-testid="total-item">{formatarPreco(total)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
