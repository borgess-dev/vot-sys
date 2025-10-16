import type { PersonalizationData } from "../PersonalizationDataType";
import type { BadgeProps } from '@fluentui/react-components';

export type VotingScreenStatusPropTypes = 'Já Utilizada' | 'Em Uso' | 'Configurada' | 'Não Configurada';

export type VotingScreenItemPropTypes = {
  id: string;
  title: string;
  status: VotingScreenStatusPropTypes;
  configuration: Partial<PersonalizationData>;
};

export type StatusBadgePropTypes = {
  status: VotingScreenStatusPropTypes;
}

export const statusToBadgeColor: Record<VotingScreenStatusPropTypes, BadgeProps['color']> = {
  'Não Configurada': 'danger',
  'Configurada': 'success',
  'Em Uso': 'brand',
  'Já Utilizada': 'informative',
};
