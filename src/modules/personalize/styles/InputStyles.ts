import type { CSSProperties } from 'react';
import type { InputStyle } from '../types/PersonalizationDataType';

interface InputProps {
    appearance: InputStyle;
    style: CSSProperties;
}

/**
 * Retorna as props 'appearance' e 'style' para um input do Fluent UI
 * com base em um estilo personalizado e uma cor ativa.
 * @param appearance O estilo desejado ('outline', 'filled-lighter', etc.)
 * @param color A cor a ser aplicada na borda ou fundo (ex: '#0078D4')
 * @returns Um objeto com as props `appearance` e `style` prontas para uso
 */
export const getInputProps = (
    appearance: InputStyle = 'outline',
    color?: string
): InputProps => {
    const finalStyle: CSSProperties = {};

    if (appearance === 'filled-lighter' && color) {
        finalStyle.backgroundColor = color;
    }
    else if (appearance === 'outline' && color) {
        finalStyle.borderColor = color;
    }

    else if (appearance === 'underline' && color) {
        finalStyle.borderBottomColor = color;
        finalStyle.borderTopColor = 'transparent';
        finalStyle.borderLeftColor = 'transparent';
        finalStyle.borderRightColor = 'transparent';
        finalStyle.borderBottomWidth = '2px';
    }

    return { appearance, style: finalStyle };
};