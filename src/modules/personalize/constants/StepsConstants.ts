export const PREDEFINED_COLORS = [
  { name: 'Branco', hex: '#FFFFFF' },
  { name: 'Azul', hex: '#0078D4' },
  { name: 'Roxo', hex: '#8A2BE2' },
  { name: 'Verde', hex: '#107C10' },
  { name: 'Rosa', hex: '#E3008C' },
];

export const INPUT_STYLE_DEFINITIONS = [
  { label: 'Clássico', value: 'filled-darker' },
  { label: 'Preenchido', value: 'filled-lighter' },
  { label: 'Contorno', value: 'outline' },
  { label: 'Sublinhado', value: 'underline' },
];

export const BUTTON_STYLE_DEFINITIONS = [
  { label: 'Clássico', value: 'primary' },
  { label: 'Contorno', value: 'outline' },
  { label: 'Elevado', value: 'elevated' },
  { label: 'Suave', value: 'soft' },
];

export const CRITERIA_DISPLAY_DEFINITIONS = [
  {
    value: 'single-page',
    label: 'Em uma única página',
    description: 'Todos os critérios são exibidos em uma longa lista na mesma tela.',
  },
  {
    value: 'one-per-page',
    label: 'Um critério por página',
    description: 'Cada critério tem sua própria tela, com botões para avançar e voltar.',
  },
];
