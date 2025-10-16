import type { ScreenDescriptionPropTypes } from '../../core/types/ScreensPropTypes';

export const personalizationSteps = [
  'Logomarca', 'Cor de Fundo', 'Cor dos Inputs', 'Cor dos Botões',
  'Estilo dos Inputs', 'Estilo dos Botões', 'Exibição',
];

export const stepDetails: ScreenDescriptionPropTypes[] = [
  {
    title: 'Passo 1: Logomarca',
    description: 'Envie a logomarca de seu evento para que os avaliadores saibam quem você é! \n Escolha uma imagem sem fundo. Serão aceitos somente os formatos PNG e SVG.'
  },
  {
    title: 'Passo 2: Cor de Fundo',
    description: 'Defina a cor de fundo que será exibida para os avaliadores em suas páginas de votação.'
  },
  {
    title: 'Passo 3: Cor de Fundo dos Inputs',
    description: 'Defina a cor de fundo que será exibida para os avaliadores nos Inputs em suas páginas de votação.'
  },
  {
    title: 'Passo 4: Cor dos Botões',
    description: 'Defina a cor que os botões que serão exibidos para os avaliadores possuirão.'
  },
  {
    title: 'Passo 5: Estilo dos Inputs',
    description: 'Defina o estilo dos inputs que serão exibidos para os avaliadores.'
  },
  {
    title: 'Passo 6: Estilo dos Botões',
    description: 'Defina o estilo dos Botões que serão exibidos para os avaliadores.'
  },
  {
    title: 'Passo 7: Listagem de Critérios',
    description: 'Defina como os critérios serão exibidos para os avaliadores'
  },

];