import { CounterBadge } from '@fluentui/react-components';
import type { StepIconPropTypes } from '../../types/PersonalizeModulePropTypes';

export default function StepIcon({ number, isActive }: StepIconPropTypes) {
  return (
    <CounterBadge
      count={number}
      shape="circular"
      size="large"
      color={isActive ? 'brand' : 'informative'} 
    />
  );
}