import type React from 'react';

export type ScreenDescriptionPropTypes = {
  title: string;
  description: string;
};

export type ScreenContainerPropTypes = {
  spacing: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  paddingX: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  paddingY: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
};

export type ScreenSlotPropTypes = {
  orientation: 'vertical' | 'horizontal';
  width: 'fit' | 'full';
  height: 'fit' | 'full';
  spacing: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  paddingX: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  paddingY: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
};

export type EmptyScreenStatePropTypes = {
  title: string;
  message: string;
  label: string;
  callback: () => void;
}
