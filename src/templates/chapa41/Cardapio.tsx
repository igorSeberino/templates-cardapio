// Spec 002 US1: o cardápio da mesa.
import { useState } from 'react';
import { contarItens, formatarPreco, minutosLinha } from '../../domain/pedido';
import type { ItemCardapio } from '../../domain/tipos';
import { CARDAPIO, CATEGORIAS } from './cardapio';
import { Comanda } from './Comanda';
import { Desenho } from './Desenho';
import { useChapa41 } from './estado';
import { ItemFolha } from './ItemFolha';
import { BarraTopo } from './BarraTopo';

export function Cardapio() {
  const { linhas, total } = useChapa41();
  const [aberto, setAberto] = useState<ItemCardapio | null>(null);
  const [comandaAberta, setComandaAberta] = useState(false);
  const quantidade = contarItens(linhas);

  return (
    <div className="chapa41">
      <BarraTopo titulo />
      <nav className="abas" aria-label="Categorias">
        {CATEGORIAS.map((c) => (
          <button
            key={c.id}
            type="button"
            className="aba"
            onClick={() => document.getElementById(`cat-${c.id}`)?.scrollIntoView({ block: 'start' })}
          >
            {c.nome}
          </button>
        ))}
      </nav>

      <div className="palco">
        <main className="cardapio" id="conteudo">
          {CATEGORIAS.map((c) => (
            <section key={c.id} id={`cat-${c.id}`} className="categoria" aria-labelledby={`tit-${c.id}`}>
              <h2 id={`tit-${c.id}`} className="categoria__titulo">{c.nome}</h2>
              <ul className="itens">
                {CARDAPIO.filter((i) => i.categoria === c.id).map((item) => (
                  <li key={item.id}>
                    <button type="button" className="item" onClick={() => setAberto(item)} data-testid={`item-${item.id}`}>
                      <Desenho item={item} className="item__desenho" />
                      <span className="item__texto">
                        <span className="item__nome">{item.nome}</span>
                        <span className="item__descricao">{item.descricao}</span>
                      </span>
                      <span className="item__valores">
                        <span className="item__preco num">{formatarPreco(item.precoCentavos)}</span>
                        <span className="item__tempo num">{minutosLinha(item, [], 1)} min</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </main>

        <Comanda aberta={comandaAberta} aoFechar={() => setComandaAberta(false)} />
      </div>

      {quantidade > 0 && !comandaAberta && (
        <div className="barra-comanda so-celular">
          <button type="button" className="botao-principal botao-largo" onClick={() => setComandaAberta(true)}>
            Ver comanda · {quantidade} {quantidade === 1 ? 'item' : 'itens'} <span className="num">{formatarPreco(total)}</span>
          </button>
        </div>
      )}

      {aberto && <ItemFolha item={aberto} aoFechar={() => setAberto(null)} />}
    </div>
  );
}
