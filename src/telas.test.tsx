import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { criarCozinha } from './domain/cozinha';
import { Acompanhamento } from './templates/chapa41/Acompanhamento';
import { Cardapio } from './templates/chapa41/Cardapio';
import { Chapa41Provider } from './templates/chapa41/estado';

function irPara(hash: string) {
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
}

beforeEach(() => {
  window.sessionStorage.clear();
  window.location.hash = '#/';
});

describe('spec 001 · seletor de templates', () => {
  it('001 US1.1 — mostra exatamente 3 templates, cada um com nome e prévia', () => {
    render(<App />);
    const lista = screen.getByRole('list');
    const itens = within(lista).getAllByRole('listitem');
    expect(itens).toHaveLength(3);
    for (const item of itens) expect(item.querySelector('svg.previa')).not.toBeNull();
    expect(screen.getByText('Chapa 41')).toBeInTheDocument();
  });

  it('001 US1.2 — escolher o template 1 abre o cardápio da hamburgueria', async () => {
    render(<App />);
    await userEvent.click(screen.getByTestId('template-chapa-41'));
    act(() => window.dispatchEvent(new HashChangeEvent('hashchange')));
    expect(await screen.findByRole('heading', { level: 1, name: 'Chapa 41' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Lanches' })).toBeInTheDocument();
  });

  it('001 US1.3 — templates 2 e 3 marcados "Em breve", sem link e anunciados como indisponíveis', () => {
    render(<App />);
    for (const id of ['template-2', 'template-3']) {
      const el = screen.getByTestId(`template-${id}`);
      expect(el.tagName).not.toBe('A');
      expect(el).toHaveAttribute('aria-disabled', 'true');
      expect(within(el).getByText('Em breve')).toBeInTheDocument();
      expect(within(el).getByText('Indisponível no protótipo')).toBeInTheDocument();
    }
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('001 US1.4 — "Trocar template" volta à página inicial', () => {
    irPara('#/chapa-41');
    render(<App />);
    expect(screen.getByRole('link', { name: /Trocar template/ })).toHaveAttribute('href', '#/');
  });

  it('001 borda — template inexistente volta à página inicial', () => {
    irPara('#/nao-existe');
    render(<App />);
    expect(window.location.hash).toBe('#/');
  });
});

function renderCardapio(mesa = 12) {
  return render(
    <Chapa41Provider mesa={mesa} relogioAtivo={false} persistir={false} cozinhaInicial={criarCozinha()}>
      <Cardapio />
    </Chapa41Provider>,
  );
}

describe('spec 002 · cardápio e pedido', () => {
  it('002 US1.1 — o cardápio mostra a mesa da URL', () => {
    irPara('#/chapa-41?mesa=12');
    render(<App />);
    expect(screen.getByTestId('mesa')).toHaveTextContent('Mesa 12');
  });

  it('002 US1.2 — sem mesa na URL mostra Mesa 7', () => {
    irPara('#/chapa-41');
    render(<App />);
    expect(screen.getByTestId('mesa')).toHaveTextContent('Mesa 7');
  });

  it('002 US1.3 — itens por categoria com nome, descrição, preço e minutos', () => {
    renderCardapio();
    for (const nome of ['Lanches', 'Acompanhamentos', 'Bebidas', 'Sobremesas']) {
      expect(screen.getByRole('heading', { level: 2, name: nome })).toBeInTheDocument();
    }
    const smash = screen.getByTestId('item-smash-41');
    expect(smash).toHaveTextContent('Smash 41');
    expect(smash).toHaveTextContent('Duas carnes de 90 g');
    expect(smash).toHaveTextContent('R$ 34,90');
    expect(smash).toHaveTextContent('10 min');
  });

  it('002 US2.1 / US2.2 — adicionais com preço e total do item recalculado', async () => {
    const u = userEvent.setup();
    renderCardapio();
    await u.click(screen.getByTestId('item-smash-41'));
    const folha = screen.getByRole('dialog', { name: 'Smash 41' });
    expect(within(folha).getByText('+ R$ 5,00')).toBeInTheDocument();
    await u.click(within(folha).getByLabelText(/Bacon/));
    await u.click(within(folha).getByLabelText(/Hambúrguer extra/));
    await u.click(within(folha).getByRole('button', { name: 'Aumentar quantidade' }));
    expect(within(folha).getByTestId('total-item')).toHaveTextContent('R$ 97,80');
  });

  it('002 US2.3 / US2.4 — observação com contador e sugestões de um toque', async () => {
    const u = userEvent.setup();
    renderCardapio();
    await u.click(screen.getByTestId('item-smash-41'));
    const folha = screen.getByRole('dialog');
    await u.click(within(folha).getByRole('button', { name: 'Sem cebola' }));
    const campo = within(folha).getByLabelText('Observação') as HTMLTextAreaElement;
    expect(campo.value).toBe('Sem cebola');
    expect(within(folha).getByText('130 caracteres restantes')).toBeInTheDocument();
    for (const s of ['Carne mal passada', 'Carne ao ponto', 'Carne bem passada']) {
      expect(within(folha).getByRole('button', { name: s })).toBeInTheDocument();
    }
    expect(campo.maxLength).toBe(140);
  });

  it('002 US2.5 — quantidade não passa de 10 nem fica abaixo de 1', async () => {
    const u = userEvent.setup();
    renderCardapio();
    await u.click(screen.getByTestId('item-refrigerante'));
    const folha = screen.getByRole('dialog');
    expect(within(folha).getByRole('button', { name: 'Diminuir quantidade' })).toBeDisabled();
    const mais = within(folha).getByRole('button', { name: 'Aumentar quantidade' });
    for (let i = 0; i < 12; i++) if (!(mais as HTMLButtonElement).disabled) await u.click(mais);
    expect(within(folha).getByLabelText('Quantidade', { selector: 'output' })).toHaveTextContent('10');
    expect(mais).toBeDisabled();
  });

  it('002 US3.1 / US3.2 / US3.3 — comanda com itens, total recalculado e espera prévia', async () => {
    const u = userEvent.setup();
    renderCardapio();
    await u.click(screen.getByTestId('item-smash-41'));
    await u.click(screen.getByLabelText(/Bacon/));
    await u.type(screen.getByLabelText('Observação'), 'Carne ao ponto');
    await u.click(screen.getByRole('button', { name: /^Adicionar/ }));
    await u.click(screen.getByTestId('item-batata-da-chapa'));
    await u.click(screen.getByRole('button', { name: /^Adicionar/ }));

    const comanda = screen.getByRole('complementary', { name: 'Comanda' });
    const linhas = within(comanda).getAllByTestId('linha-comanda');
    expect(linhas).toHaveLength(2);
    expect(linhas[0]).toHaveTextContent('1× Smash 41');
    expect(linhas[0]).toHaveTextContent('+ Bacon');
    expect(linhas[0]).toHaveTextContent('“Carne ao ponto”');
    expect(within(comanda).getByTestId('total-pedido')).toHaveTextContent('R$ 56,80'); // 39,90 + 16,90
    // (30 de fila + 12 do lanche + 6 da batata) / 2 = 24
    expect(within(comanda).getByTestId('espera-previa')).toHaveTextContent('24 min');

    await u.click(within(comanda).getByRole('button', { name: 'Aumentar Smash 41' }));
    expect(within(comanda).getByTestId('total-pedido')).toHaveTextContent('R$ 96,70');
    await u.click(within(linhas[1]!).getByRole('button', { name: /Remover/ }));
    expect(within(comanda).getByTestId('total-pedido')).toHaveTextContent('R$ 79,80');
  });

  it('002 US3.4 — enviar dá número ao pedido e abre o acompanhamento', async () => {
    const u = userEvent.setup();
    irPara('#/chapa-41?mesa=12');
    render(<App />);
    await u.click(screen.getByTestId('item-smash-41'));
    await u.click(screen.getByRole('button', { name: /^Adicionar/ }));
    await u.click(screen.getByRole('button', { name: 'Enviar para a cozinha' }));
    act(() => window.dispatchEvent(new HashChangeEvent('hashchange')));
    expect(window.location.hash).toBe('#/chapa-41/pedido/1043?mesa=12');
    expect(await screen.findByRole('heading', { level: 1, name: 'Pedido enviado' })).toBeInTheDocument();
  });

  it('002 US3.5 — comanda vazia não deixa enviar', () => {
    renderCardapio();
    expect(screen.getByText(/Sua comanda está vazia/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enviar para a cozinha' })).toBeDisabled();
  });
});

describe('spec 003 · acompanhamento', () => {
  async function enviarSmash() {
    const u = userEvent.setup();
    irPara('#/chapa-41?mesa=12');
    const r = render(<App />);
    await u.click(screen.getByTestId('item-smash-41'));
    await u.click(screen.getByRole('button', { name: /^Adicionar/ }));
    await u.click(screen.getByRole('button', { name: 'Enviar para a cozinha' }));
    act(() => window.dispatchEvent(new HashChangeEvent('hashchange')));
    return { u, ...r };
  }

  it('003 US1.1 — confirma "Pedido enviado" com número, mesa e itens', async () => {
    await enviarSmash();
    expect(screen.getByRole('heading', { level: 1, name: 'Pedido enviado' })).toBeInTheDocument();
    expect(screen.getByText(/Pedido nº/)).toHaveTextContent('Pedido nº 1043 · Mesa 12');
    expect(screen.getByRole('region', { name: 'Comanda enviada' })).toHaveTextContent('1× Smash 41');
  });

  it('003 US1.2 — "Pedir mais" volta ao cardápio e o novo pedido é outro', async () => {
    const { u } = await enviarSmash();
    await u.click(screen.getByRole('button', { name: 'Pedir mais' }));
    act(() => window.dispatchEvent(new HashChangeEvent('hashchange')));
    expect(screen.getByRole('heading', { level: 1, name: 'Chapa 41' })).toBeInTheDocument();
    await u.click(screen.getByTestId('item-refrigerante'));
    await u.click(screen.getByRole('button', { name: /^Adicionar/ }));
    await u.click(screen.getByRole('button', { name: 'Enviar para a cozinha' }));
    expect(window.location.hash).toBe('#/chapa-41/pedido/1044?mesa=12');
  });

  it('003 US2.3 — mostra a espera e quantos pedidos estão à frente', async () => {
    await enviarSmash();
    // (30 + 10) / 2 = 20
    expect(screen.getByTestId('espera')).toHaveTextContent('20 min');
    expect(screen.getByTestId('a-frente')).toHaveTextContent('3 pedidos à frente na cozinha');
  });

  it('003 US3.2 — etapa atual destacada e anunciada ao leitor de tela', async () => {
    await enviarSmash();
    const etapas = within(screen.getByTestId('etapas')).getAllByRole('listitem');
    expect(etapas.map((e) => e.textContent?.replace(/Agora|\(concluída\)/g, '').trim())).toEqual([
      'Enviado',
      'Confirmado pela cozinha',
      'Preparando',
      'Pronto',
      'Entregue na mesa',
    ]);
    expect(etapas[0]).toHaveAttribute('aria-current', 'step');
    expect(screen.getByTestId('anuncio-etapa')).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByTestId('anuncio-etapa')).toHaveTextContent('Etapa atual: Enviado');
  });

  it('003 US4.1 / US4.2 — painel de simulação com pausar, avançar etapa e tempo real', async () => {
    const { u } = await enviarSmash();
    const painel = screen.getByRole('region', { name: /Simulação para apresentação/ });
    expect(painel).toHaveTextContent('1 minuto = 1 segundo');
    await u.click(within(painel).getByRole('button', { name: 'Avançar etapa' }));
    expect(screen.getByTestId('anuncio-etapa')).toHaveTextContent('Etapa atual: Confirmado pela cozinha');
    await u.click(within(painel).getByRole('button', { name: 'Pausar' }));
    expect(within(painel).getByRole('button', { name: 'Continuar' })).toBeInTheDocument();
    await u.click(within(painel).getByRole('button', { name: 'Usar tempo real' }));
    expect(painel).toHaveTextContent('tempo real');
  });

  it('003 US2.5 — no fim, a espera mostra Pronto e depois Entregue', async () => {
    const { u } = await enviarSmash();
    const painel = screen.getByRole('region', { name: /Simulação para apresentação/ });
    const avancar = within(painel).getByRole('button', { name: 'Avançar etapa' });
    for (let i = 0; i < 3; i++) await u.click(avancar);
    expect(screen.getByTestId('espera')).toHaveTextContent('Pronto');
    await u.click(avancar);
    expect(screen.getByTestId('espera')).toHaveTextContent('Entregue');
    expect(avancar).toBeDisabled();
  });

  it('003 borda — recarregar mantém o pedido e a etapa', async () => {
    const { u, unmount } = await enviarSmash();
    await u.click(screen.getByRole('button', { name: 'Avançar etapa' }));
    unmount();
    render(<App />);
    expect(screen.getByTestId('anuncio-etapa')).toHaveTextContent('Etapa atual: Confirmado pela cozinha');
  });

  it('003 borda — pedido inexistente mostra aviso', () => {
    render(
      <Chapa41Provider mesa={12} relogioAtivo={false} persistir={false}>
        <Acompanhamento numero={9999} />
      </Chapa41Provider>,
    );
    expect(screen.getByRole('heading', { name: 'Pedido não encontrado' })).toBeInTheDocument();
  });
});
