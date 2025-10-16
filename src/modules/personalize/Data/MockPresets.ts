import type { VotingScreenItemPropTypes } from '../types/PresetsPage/votingScreenTypes';

export const mockPresets: VotingScreenItemPropTypes[] = [
  {
    id: 'festival-musica-paracatu-2025',
    title: '25º Festival de Musica de Paracatu',
    status: 'Não Configurada',
    configuration: {
      backgroundColor: '#E0E0E0',
      inputColor: '#ffffff',
      buttonColor: '#0f6cbd',
      inputAppearance: 'outline',
      buttonAppearance: 'primary',
      criteriaDisplayMode: 'single-page',
    },
  },
  {
    id: 'melhores-ano-2025',
    title: 'Melhores do ano 2025',
    status: 'Configurada',
    configuration: {
      backgroundColor: '#104E8B',
      inputColor: '#ffffff',
      buttonColor: '#104E8B',
      inputAppearance: 'filled-darker',
      buttonAppearance: 'outline',
      criteriaDisplayMode: 'single-page',
    },
  },
  {
    id: 'festival-musica-vazante-2025',
    title: '3º Festival de Música de Vazante',
    status: 'Em Uso',
    configuration: {
      backgroundColor: '#586879ff',
      inputColor: '#ddc4c4ff',
      buttonColor: '#318ae4ff',
      inputAppearance: 'filled-lighter',
      buttonAppearance: 'elevated',
      criteriaDisplayMode: 'one-per-page',
    },
  },
  {
    id: 'festival-gastronomia-vazante-2025',
    title: '3º Festival Gastronômico de Vazante',
    status: 'Já Utilizada',
    configuration: {
      backgroundColor: '#ce2365ff',
      inputColor: '#ecd7d7ff',
      buttonColor: '#7fad29ff',
      inputAppearance: 'underline',
      buttonAppearance: 'soft',
      criteriaDisplayMode: 'one-per-page',
    },
  },
];