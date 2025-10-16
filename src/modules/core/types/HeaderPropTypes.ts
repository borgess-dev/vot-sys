import type React from 'react';

export type HeaderPropTypes = {
  variant: 'primary' | 'transparent';
  children: React.ReactNode;
};

export type HeaderSlotPropTypes = {
  size: 'full' | 'fit';
  align: 'left' | 'right' | 'center';
  children: React.ReactNode;
};
