import type React from 'react';

export type VotingRoundContainerPropTypes = {
  children: React.ReactNode;
};

export type VotingRoundSlotPropTypes = {
  width: 'fit' | 'full';
  height: 'fit' | 'full';
  orientation: 'vertical' | 'horizontal';
  spacing: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  paddingX: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  paddingY: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
};

export type VotingRoundMethodPropTypes = {
  method: 'selection' | 'numeric';
};

export type ItemContainerPropTypes = {
  colors: 'red' | 'yellow' | 'blue' | 'pink' | 'green' | 'purple';
};

export type AddItemPropTypes = {
  onClick: () => void;
  text: string;
};

export type VotingRoundItemListPropTypes = {
  title: string;
  children: React.ReactNode;
};
