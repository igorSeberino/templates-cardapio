// D8: cardápio fictício da Chapa 41. O cliente real troca só este arquivo.
import type { Adicional, Categoria, ItemCardapio } from '../../domain/tipos';

const ADICIONAIS_LANCHE: Adicional[] = [
  { id: 'hamburguer-extra', nome: 'Hambúrguer extra', precoCentavos: 900, minutosExtra: 3, camada: 'carne' },
  { id: 'bacon', nome: 'Bacon', precoCentavos: 500, minutosExtra: 2, camada: 'bacon' },
  { id: 'cheddar', nome: 'Cheddar', precoCentavos: 400, minutosExtra: 1, camada: 'cheddar' },
  { id: 'ovo', nome: 'Ovo na chapa', precoCentavos: 350, minutosExtra: 2, camada: 'ovo' },
  { id: 'cebola-caramelizada', nome: 'Cebola caramelizada', precoCentavos: 450, minutosExtra: 1, camada: 'cebola' },
  { id: 'picles', nome: 'Picles', precoCentavos: 200, minutosExtra: 0, camada: 'picles' },
];

export const CATEGORIAS: Array<{ id: Categoria; nome: string }> = [
  { id: 'lanches', nome: 'Lanches' },
  { id: 'acompanhamentos', nome: 'Acompanhamentos' },
  { id: 'bebidas', nome: 'Bebidas' },
  { id: 'sobremesas', nome: 'Sobremesas' },
];

export const CARDAPIO: ItemCardapio[] = [
  {
    id: 'smash-41',
    nome: 'Smash 41',
    descricao: 'Duas carnes de 90 g prensadas na chapa, cheddar, cebola tostada e molho da casa no pão brioche.',
    categoria: 'lanches',
    precoCentavos: 3490,
    minutosPreparo: 10,
    adicionais: ADICIONAIS_LANCHE,
    camadas: ['pao-topo', 'molho', 'cheddar', 'carne', 'cebola', 'carne', 'pao-base'],
  },
  {
    id: 'classico-do-balcao',
    nome: 'Clássico do Balcão',
    descricao: 'Carne de 160 g, queijo prato, alface, tomate e maionese verde.',
    categoria: 'lanches',
    precoCentavos: 3190,
    minutosPreparo: 12,
    adicionais: ADICIONAIS_LANCHE,
    camadas: ['pao-topo', 'molho', 'alface', 'tomate', 'queijo', 'carne', 'pao-base'],
  },
  {
    id: 'bacon-chiado',
    nome: 'Bacon Chiado',
    descricao: 'Carne de 160 g, bacon em tiras, cheddar e cebola caramelizada.',
    categoria: 'lanches',
    precoCentavos: 3890,
    minutosPreparo: 13,
    adicionais: ADICIONAIS_LANCHE,
    camadas: ['pao-topo', 'cebola', 'bacon', 'cheddar', 'carne', 'pao-base'],
  },
  {
    id: 'azulejo-verde',
    nome: 'Azulejo Verde',
    descricao: 'Hambúrguer de grão-de-bico, queijo prato, rúcula, tomate e picles. Vegetariano.',
    categoria: 'lanches',
    precoCentavos: 3290,
    minutosPreparo: 11,
    adicionais: ADICIONAIS_LANCHE.filter((a) => a.id !== 'bacon' && a.id !== 'hamburguer-extra'),
    camadas: ['pao-topo', 'alface', 'tomate', 'queijo', 'carne-vegetal', 'picles', 'pao-base'],
  },
  {
    id: 'batata-da-chapa',
    nome: 'Batata da chapa',
    descricao: 'Porção de batata rústica com páprica.',
    categoria: 'acompanhamentos',
    precoCentavos: 1690,
    minutosPreparo: 6,
    adicionais: [
      { id: 'cheddar-bacon', nome: 'Cheddar e bacon', precoCentavos: 600, minutosExtra: 1 },
      { id: 'maionese-verde', nome: 'Maionese verde', precoCentavos: 300, minutosExtra: 0 },
    ],
    silhueta: 'batata',
  },
  {
    id: 'aneis-de-cebola',
    nome: 'Anéis de cebola',
    descricao: 'Empanados na hora, com molho barbecue.',
    categoria: 'acompanhamentos',
    precoCentavos: 1890,
    minutosPreparo: 7,
    adicionais: [],
    silhueta: 'aneis',
  },
  {
    id: 'refrigerante',
    nome: 'Refrigerante lata',
    descricao: '350 ml. Pergunte os sabores.',
    categoria: 'bebidas',
    precoCentavos: 700,
    minutosPreparo: 1,
    adicionais: [],
    silhueta: 'lata',
  },
  {
    id: 'limonada',
    nome: 'Limonada da casa',
    descricao: 'Limão espremido na hora, 400 ml.',
    categoria: 'bebidas',
    precoCentavos: 1090,
    minutosPreparo: 3,
    adicionais: [{ id: 'sem-acucar', nome: 'Sem açúcar', precoCentavos: 0, minutosExtra: 0 }],
    silhueta: 'copo',
  },
  {
    id: 'milkshake',
    nome: 'Milkshake de doce de leite',
    descricao: '400 ml, batido na hora.',
    categoria: 'bebidas',
    precoCentavos: 1990,
    minutosPreparo: 4,
    adicionais: [{ id: 'calda-extra', nome: 'Calda extra', precoCentavos: 250, minutosExtra: 0 }],
    silhueta: 'milkshake',
  },
  {
    id: 'brownie',
    nome: 'Brownie na chapa',
    descricao: 'Brownie quente com uma bola de sorvete de creme.',
    categoria: 'sobremesas',
    precoCentavos: 1790,
    minutosPreparo: 5,
    adicionais: [],
    silhueta: 'brownie',
  },
];

export const SUGESTOES_OBSERVACAO = ['Sem cebola', 'Carne mal passada', 'Carne ao ponto', 'Carne bem passada'];

export function buscarItem(id: string): ItemCardapio | undefined {
  return CARDAPIO.find((i) => i.id === id);
}
