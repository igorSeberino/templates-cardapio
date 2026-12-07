// Spec 003: pedido enviado, tempo de espera, etapas e controle de apresentação.
import { aFrente, buscarPedido, esperaDoPedido, etapaDoPedido } from '../../domain/cozinha';
import { formatarPreco } from '../../domain/pedido';
import { ETAPAS, ROTULO_ETAPA } from '../../domain/tipos';
import { navegar } from '../../rota';
import { BarraTopo } from './BarraTopo';
import { buscarItem } from './cardapio';
import { useChapa41 } from './estado';

export function Acompanhamento({ numero }: { numero: number }) {
  const { cozinha, mesa, modo, pausado, alternarPausa, alternarModo, proximaEtapa } = useChapa41();
  const pedido = buscarPedido(cozinha, numero);

  if (!pedido || !pedido.doCliente) {
    return (
      <div className="chapa41">
        <BarraTopo />
        <main className="acompanhamento">
          <h1 className="acomp__titulo">Pedido não encontrado</h1>
          <p>Este pedido não está na cozinha desta simulação.</p>
          <a className="botao-secundario" href={`#/chapa-41?mesa=${mesa}`}>Voltar ao cardápio</a>
        </main>
      </div>
    );
  }

  const etapa = etapaDoPedido(cozinha, numero);
  const indiceEtapa = ETAPAS.indexOf(etapa);
  const espera = esperaDoPedido(cozinha, numero);
  const frente = aFrente(cozinha, numero);
  const pronto = etapa === 'pronto' || etapa === 'entregue';

  return (
    <div className="chapa41">
      <BarraTopo />
      <main className="acompanhamento">
        <p className="acomp__sobre">Pedido nº <span className="num">{pedido.numero}</span> · Mesa {pedido.mesa}</p>
        <h1 className="acomp__titulo">Pedido enviado</h1>

        <section className="espera" aria-labelledby="tit-espera">
          <h2 id="tit-espera" className="espera__rotulo">{pronto ? 'Seu pedido' : 'Espera estimada'}</h2>
          <p className="espera__valor num" data-testid="espera">
            {etapa === 'entregue' ? 'Entregue' : pronto ? 'Pronto' : espera === 0 ? 'menos de 1 min' : `${espera} min`}
          </p>
          {!pronto && (
            <p className="espera__fila" data-testid="a-frente">
              {frente.length === 0
                ? 'Nenhum pedido à frente: o seu está na chapa.'
                : `${frente.length} ${frente.length === 1 ? 'pedido' : 'pedidos'} à frente na cozinha`}
            </p>
          )}
        </section>

        {!pronto && (
          <section className="trilho" aria-labelledby="tit-trilho">
            <h2 id="tit-trilho" className="secao__titulo">Trilho da cozinha</h2>
            <ol className="trilho__comandas" tabIndex={0} aria-labelledby="tit-trilho">
              {frente.map((p) => (
                <li key={p.numero} className="mini-comanda">
                  <span>Mesa {p.mesa}</span>
                  <span className="num">{Math.ceil(p.restante)} min</span>
                </li>
              ))}
              <li className="mini-comanda mini-comanda--sua" aria-current="true">
                <span>Sua · Mesa {pedido.mesa}</span>
                <span className="num">{Math.ceil(pedido.restante)} min</span>
              </li>
            </ol>
          </section>
        )}

        <section aria-labelledby="tit-etapas">
          <h2 id="tit-etapas" className="secao__titulo">Andamento</h2>
          <ol className="etapas" data-testid="etapas">
            {ETAPAS.map((e, i) => (
              <li
                key={e}
                className={`etapa ${i < indiceEtapa ? 'etapa--feita' : i === indiceEtapa ? 'etapa--atual' : 'etapa--futura'}`}
                aria-current={i === indiceEtapa ? 'step' : undefined}
              >
                <span className="etapa__marca" aria-hidden="true" />
                <span className="etapa__nome">{ROTULO_ETAPA[e]}</span>
                {i === indiceEtapa && <span className="etapa__agora">Agora</span>}
                {i < indiceEtapa && <span className="visualmente-oculto"> (concluída)</span>}
              </li>
            ))}
          </ol>
          <p className="visualmente-oculto" aria-live="polite" data-testid="anuncio-etapa">
            Etapa atual: {ROTULO_ETAPA[etapa]}
          </p>
        </section>

        <section className="comanda comanda--enviada" aria-labelledby="tit-itens">
          <h2 id="tit-itens" className="comanda__titulo">Comanda enviada</h2>
          <ul className="comanda__linhas">
            {(pedido.linhas ?? []).map((l) => {
              const item = buscarItem(l.itemId);
              if (!item) return null;
              const extras = item.adicionais.filter((a) => l.adicionalIds.includes(a.id)).map((a) => a.nome);
              return (
                <li key={l.chave} className="linha">
                  <div className="linha__cabeca">
                    <span className="linha__nome"><span className="num">{l.quantidade}×</span> {item.nome}</span>
                  </div>
                  {extras.length > 0 && <p className="linha__detalhe">+ {extras.join(', ')}</p>}
                  {l.observacao && <p className="linha__detalhe linha__obs">“{l.observacao}”</p>}
                </li>
              );
            })}
          </ul>
          {pedido.totalCentavos !== undefined && (
            <p className="comanda__total"><span>Total</span><span className="num">{formatarPreco(pedido.totalCentavos)}</span></p>
          )}
        </section>

        <button type="button" className="botao-secundario botao-largo" onClick={() => navegar(`/chapa-41?mesa=${pedido.mesa}`)}>
          Pedir mais
        </button>

        <section className="apresentacao" aria-labelledby="tit-apresentacao">
          <h2 id="tit-apresentacao" className="apresentacao__titulo">
            Simulação para apresentação · {modo === 'acelerado' ? '1 minuto = 1 segundo' : 'tempo real'}
            {pausado ? ' · pausada' : ''}
          </h2>
          <div className="apresentacao__botoes">
            <button type="button" className="botao-texto" onClick={alternarPausa}>{pausado ? 'Continuar' : 'Pausar'}</button>
            <button type="button" className="botao-texto" onClick={() => proximaEtapa(numero)} disabled={etapa === 'entregue'}>
              Avançar etapa
            </button>
            <button type="button" className="botao-texto" onClick={alternarModo}>
              {modo === 'acelerado' ? 'Usar tempo real' : 'Acelerar'}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
