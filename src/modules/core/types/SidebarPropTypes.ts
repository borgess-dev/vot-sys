import type React from 'react';

export type SidebarContainerPropTypes = {
  children: React.ReactNode;
};

export type SidebarSlotPropTypes = {
  size: 'full' | 'fit';
  justify: 'top' | 'bottom' | 'center';
  spacing: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none';
  children: React.ReactNode;
};
