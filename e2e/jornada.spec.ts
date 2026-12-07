// T5.2 e T5.3 do pacote P1: a jornada inteira no navegador e o scan de acessibilidade.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function semViolacoesGraves(page: Page) {
  // O @axe-core/playwright tipa a Page pela própria cópia do playwright-core; o objeto é o mesmo.
  type PaginaAxe = ConstructorParameters<typeof AxeBuilder>[0]['page'];
  const r = await new AxeBuilder({ page: page as unknown as PaginaAxe }).analyze();
  const graves = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(graves.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
}

async function semRolagemHorizontal(page: Page) {
  const largura = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(largura).toBeLessThanOrEqual(0);
}

test('T5.2 — escolher template → personalizar → enviar → Entregue', async ({ page }) => {
  test.setTimeout(120_000);
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(String(e)));

  await page.goto('/#/');
  await semViolacoesGraves(page);
  await page.getByTestId('template-chapa-41').click();
  await expect(page.getByRole('heading', { level: 1, name: 'Chapa 41' })).toBeVisible();

  await page.goto('/#/chapa-41?mesa=12');
  await expect(page.getByTestId('mesa')).toHaveText('Mesa 12');
  await semViolacoesGraves(page);
  await semRolagemHorizontal(page);

  await page.getByTestId('item-smash-41').click();
  const folha = page.getByRole('dialog', { name: 'Smash 41' });
  await folha.getByLabel('Bacon').check();
  await folha.getByLabel('Hambúrguer extra').check();
  await folha.getByRole('button', { name: 'Sem cebola' }).click();
  await folha.getByRole('button', { name: 'Aumentar quantidade' }).click();
  await expect(folha.getByTestId('total-item')).toHaveText('R$ 97,80');
  await semViolacoesGraves(page);
  await folha.getByRole('button', { name: /^Adicionar/ }).click();

  const verComanda = page.getByRole('button', { name: /Ver comanda/ });
  if (await verComanda.isVisible()) await verComanda.click();
  const comanda = page.getByRole('complementary', { name: 'Comanda' });
  await expect(comanda.getByTestId('total-pedido')).toHaveText('R$ 97,80');
  await expect(comanda).toContainText('“Sem cebola”');
  await comanda.getByRole('button', { name: 'Enviar para a cozinha' }).click();

  await expect(page.getByRole('heading', { level: 1, name: 'Pedido enviado' })).toBeVisible();
  await expect(page.getByTestId('espera')).toContainText('min');
  await semViolacoesGraves(page);
  await semRolagemHorizontal(page);

  // Sem intervenção, a simulação acelerada leva o pedido até a mesa (spec 003, Sucesso: < 1 min).
  await expect(page.getByTestId('anuncio-etapa')).toHaveText('Etapa atual: Entregue na mesa', { timeout: 60_000 });
  await expect(page.getByTestId('espera')).toHaveText('Entregue');
  expect(erros).toEqual([]);
});

test('003 borda — recarregar a página mantém o pedido', async ({ page }) => {
  await page.goto('/#/chapa-41?mesa=4');
  await page.getByTestId('item-refrigerante').click();
  await page.getByRole('dialog').getByRole('button', { name: /^Adicionar/ }).click();
  const verComanda = page.getByRole('button', { name: /Ver comanda/ });
  if (await verComanda.isVisible()) await verComanda.click();
  await page.getByRole('button', { name: 'Enviar para a cozinha' }).click();
  await expect(page.getByText(/Pedido nº/)).toContainText('Mesa 4');
  const url = page.url();
  await page.reload();
  expect(page.url()).toBe(url);
  await expect(page.getByRole('heading', { level: 1, name: 'Pedido enviado' })).toBeVisible();
});
