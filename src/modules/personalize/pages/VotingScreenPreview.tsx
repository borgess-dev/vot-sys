import { Image, Title2, Body1, Button, Input } from '@fluentui/react-components';
import type { InputStyle, ButtonAppearance } from '../types/PersonalizationDataType';
import { getButtonProps } from '../styles/ButtonStyles';
import { getInputProps } from '../styles/InputStyles';

interface VotingScreenPreviewProps {
  settings?: {
    backgroundColor?: string;
    inputColor?: string; 
    buttonColor?: string;
    inputAppearance?: InputStyle;
    buttonAppearance?: ButtonAppearance;
  };
  logoPreviewUrl: string | null;
}

export default function VotingScreenPreview({
  settings,
  logoPreviewUrl,
}: VotingScreenPreviewProps) {
  const safeSettings = settings || {};
  const { 
    backgroundColor = '#FFFFFF', 
    inputColor = '#0078D4',
    buttonColor = '#0078D4',
    inputAppearance = 'outline',
    buttonAppearance = 'primary',
  } = safeSettings;

  const inputProps = getInputProps(inputAppearance, inputColor);
  const buttonProps = getButtonProps(buttonAppearance, buttonColor);
  
  return (
    <div
      className="w-full h-full p-6 flex flex-col gap-6 transition-colors duration-300"
      style={{ backgroundColor }}
    >
      {logoPreviewUrl && (<Image src={logoPreviewUrl} alt="Prévia da logomarca" className="max-h-24 self-center" />)}
      <Title2 align="center">Título da Votação</Title2>
      <Body1 align="center">Aqui aparecerá a descrição ou pergunta do critério.</Body1>
      
      <div className="w-full mt-auto flex flex-col gap-3">
        <Input 
          placeholder="Digite sua resposta aqui..."
          {...inputProps}
        />
        <Button 
          size="large"
          {...buttonProps}
        >
          Confirmar
        </Button>
      </div>
    </div>
  );
}