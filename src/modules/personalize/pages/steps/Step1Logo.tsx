import React, { useRef } from 'react';
import {
  Button,
  Image,
  Field,
} from '@fluentui/react-components';
import { ImageAdd20Regular } from '@fluentui/react-icons';
import type { Step1LogoPropTypes } from '../../types/StepsPropTypes';
import { useStep1LogoStyles } from '../../styles/stepsStyles';

export default function Step1Logo({ logoPreview, onFileSelect }: Step1LogoPropTypes) {
  const styles = useStep1LogoStyles();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleLogoSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <Field
      className="flex flex-col items-start p-6 border border-neutral-200 rounded-lg min-h-[350px] w-full"
    >
      <input
        type="file"
        accept="image/png, image/svg+xml"
        ref={fileInputRef}
        onChange={handleLogoSelect}
        style={{ display: 'none' }}
      />

      <div className={styles.container}>
        {logoPreview && (
          <Image
            src={logoPreview}
            alt="Prévia da logomarca"
            className={styles.logoImage}
          />
        )}

        <Button
          appearance="primary"
          size="large"
          icon={<ImageAdd20Regular />}
          onClick={handleUploadClick}
        >
          {logoPreview ? 'Trocar Imagem' : 'Selecionar Imagem do Dispositivo'}
        </Button>
      </div>
    </Field>
  );
}