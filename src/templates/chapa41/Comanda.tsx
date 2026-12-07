// Spec 002 US3: a comanda (sacola) — revisar e enviar.
import { esperaSeEnviar } from '../../domain/cozinha';
import { QUANTIDADE_MAX, QUANTIDADE_MIN, formatarPreco, precoLinha } from '../../domain/pedido';
import { navegar } from '../../rota';
import { buscarItem } from './cardapio';
import { useChapa41 } from './estado';
import { IconeFechar, IconeLixeira, IconeMais, IconeMenos } from './icones';

interface Props {
  aberta: boolean;
  aoFechar: () => void;
}

export function Comanda({ aberta, aoFechar }: Props) {
  const { mesa, linhas, total, minutos, cozinha, alterarQuantidade, remover, enviar } = useChapa41();
  const vazia = linhas.length === 0;

  const aoEnviar = () => {
    const numero = enviar();
    if (numero !== null) {
      aoFechar();
      navegar(`/chapa-41/pedido/${numero}?mesa=${mesa}`);
    }
  };

  return (
    <aside className={`lado ${aberta ? 'lado--aberto' : ''}`} aria-label="Comanda">
      <div className="comanda">
        <header className="comanda__topo">
          <h2 className="comanda__titulo">Comanda · Mesa {mesa}</h2>
          <button type="button" className="botao-icone so-celular" onClick={aoFechar} aria-label="Fechar comanda">
            <IconeFechar />
          </button>
        </header>

        {vazia ? (
          <p className="comanda__vazia">Sua comanda está vazia. Escolha um item do cardápio.</p>
        ) : (
          <ul className="comanda__linhas">
            {linhas.map((l) => {
              const item = buscarItem(l.itemId);
              if (!item) return null;
              const nomesAdicionais = item.adicionais.filter((a) => l.adicionalIds.includes(a.id)).map((a) => a.nome);
              return (
                <li key={l.chave} className="linha" data-testid="linha-comanda">
                  <div className="linha__cabeca">
                    <span className="linha__nome">
                      <span className="num">{l.quantidade}×</span> {item.nome}
                    </span>
                    <span className="num">{formatarPreco(precoLinha(item, l.adicionalIds, l.quantidade))}</span>
                  </div>
                  {nomesAdicionais.length > 0 && <p className="linha__detalhe">+ {nomesAdicionais.join(', ')}</p>}
                  {l.observacao && <p className="linha__detalhe linha__obs">“{l.observacao}”</p>}
                  <div className="linha__acoes">
                    <div className="quantidade quantidade--pequena" role="group" aria-label={`Quantidade de ${item.nome}`}>
                      <button
                        type="button"
                        className="botao-icone"
                        aria-label={`Diminuir ${item.nome}`}
                        disabled={l.quantidade <= QUANTIDADE_MIN}
                        onClick={() => alterarQuantidade(l.chave, l.quantidade - 1)}
                      >
                        <IconeMenos />
                      </button>
                      <span className="num">{l.quantidade}</span>
                      <button
                        type="button"
                        className="botao-icone"
                        aria-label={`Aumentar ${item.nome}`}
                        disabled={l.quantidade >= QUANTIDADE_MAX}
                        onClick={() => alterarQuantidade(l.chave, l.quantidade + 1)}
                      >
                        <IconeMais />
                      </button>
                    </div>
                    <button type="button" className="botao-texto" onClick={() => remover(l.chave)}>
                      <IconeLixeira /> Remover
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="comanda__rodape">
          <p className="comanda__total">
            <span>Total</span>
            <span className="num" data-testid="total-pedido">{formatarPreco(total)}</span>
          </p>
          {!vazia && (
            <p className="comanda__espera" data-testid="espera-previa">
              Fica pronto em cerca de <strong className="num">{esperaSeEnviar(cozinha, minutos)} min</strong>
            </p>
          )}
          <button type="button" className="botao-principal botao-largo" disabled={vazia} onClick={aoEnviar}>
            Enviar para a cozinha
          </button>
        </div>
      </div>
    </aside>
  );
}
