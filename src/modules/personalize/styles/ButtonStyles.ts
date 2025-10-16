import type { CSSProperties } from 'react';
import type { ButtonAppearance } from '../types/PersonalizationDataType';

const getTextColorForBackground = (hexColor: string): 'white' | 'black' => {
  if (!hexColor || hexColor.length < 7) return 'white';
  try {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? 'black' : 'white';
  } catch (e) {
    return 'white';
  }
};

interface ButtonProps {
  appearance: 'primary' | 'outline';
  style: CSSProperties;
}

/**
 * Retorna as props 'appearance' e 'style' para um botão do Fluent UI
 * com base em um estilo personalizado e uma cor ativa.
 * @param appearance O estilo personalizado ('primary', 'elevated', etc.)
 * @param color A cor de fundo/borda a ser aplicada (ex: '#0078D4')
 * @returns Um objeto com as props `appearance` e `style`
 */
export const getButtonProps = (
  appearance: ButtonAppearance,
  color?: string
): ButtonProps => {
  let finalAppearance: 'primary' | 'outline' = 'primary';
  const finalStyle: CSSProperties = {
    borderWidth: '2px',
    borderStyle: 'solid',
  };

  if (appearance === 'outline') {
    finalAppearance = appearance;
  } else if (appearance === 'elevated') {
    finalAppearance = 'primary';
    finalStyle.boxShadow = '0 2px 4px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.08)';
  } else if (appearance === 'soft') {
    finalAppearance = 'primary';
    finalStyle.borderRadius = '99px';
  }

  if (color) {
    const textColor = getTextColorForBackground(color);
    finalStyle.color = textColor;

    if (finalAppearance === 'outline') {
      finalStyle.backgroundColor = 'transparent';
      finalStyle.borderColor = color;
      finalStyle.color = color;
    } else {
      finalStyle.backgroundColor = color;
      finalStyle.borderColor = 'transparent';
    }
  }

  return { appearance: finalAppearance, style: finalStyle };
};