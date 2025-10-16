import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  Button,
  Title2,
  Body2,
  LargeTitle,
  Spinner,
} from '@fluentui/react-components';

import { Eye24Filled } from '@fluentui/react-icons';
import useMediaQuery from '../../../core/hooks/useMediaQuery';

import { Screen } from '../../../core/components/Screens/Screen';

import PersonalizeModuleActions from '../../components/tabList/PersonalizeModuleActions';
import PreviewFrame from '../../components/PreviewFrame/PreviewFrame';
import VotingScreenPreview from '../VotingScreenPreview';
import Step1Logo from './Step1Logo';
import Step2BackgroundColor from './Step2BackgroundColor';
import Step3InputColor from './Step3InputColor';
import Step4ButtonColor from './Step4ButtonColor';
import Step5InputStyle from './Step5InputStyle';
import Step6ButtonStyle from './Step6ButtonStyle';
import Step7CriteriaDisplay from './Step7CriteriaDisplay';
import type { PersonalizationData } from '../../types/PersonalizationDataType';
import { personalizationSteps, stepDetails } from '../../constants/PersonalizePageConstants';
import ConfirmationDialog from '../../../core/components/Dialog/Dialog';
import type { ConfirmationDialogProps } from '../../../core/types/DialogPropTypes';
import { useAppToasts } from '../../../core/hooks/useAppToasts';

import { mockPresets } from '../../Data/MockPresets';
import { MobilePreviewDrawer } from '../../components/PreviewFrame/MobilePreviewDrawer';

export default function PersonalizePage() {
  const { screenId } = useParams<{ screenId: string }>();
  const navigate = useNavigate();

  const isMobile = useMediaQuery('(max-width: 1023px)');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const [isLoading, setIsLoading] = useState(true);

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<PersonalizationData>({
    backgroundColor: '#FFFFFF',
    inputColor: '#F5F5F5',
    buttonColor: '#0078D4',
    inputAppearance: 'filled-lighter',
    buttonAppearance: 'primary',
    criteriaDisplayMode: 'single-page',
  });

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const totalSteps = personalizationSteps.length;

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<Omit<ConfirmationDialogProps, 'open' | 'onCancel'>>({
    title: '',
    message: '',
    onConfirm: () => { },
  });
  const { notifySuccess, notifyInfo } = useAppToasts();

  useEffect(() => {
    document.title = 'Tally | Telas de Votação';
  }, []);

  useEffect(() => {
    setTimeout(() => {
      if (screenId) {
        const foundScreen = mockPresets.find(screen => screen.id === screenId);

        if (foundScreen) {
          setFormData(foundScreen.configuration);
        }
      }
      setIsLoading(false);
    }, 500);
  }, [screenId]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full w-full">
        <Spinner label="Carregando configurações..." />
      </div>
    );
  }

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  const handlePrevious = () => setCurrentStep(prev => Math.max(prev - 1, 1));
  const handleStepClick = (step: number) => setCurrentStep(step);

  const handleFileSelect = (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    setLogoPreview(previewUrl);
    setFormData({ ...formData, logoFile: file });
  };

  const handleConfirmSave = () => {
    console.log('DADOS FINAIS PARA ENVIAR:', formData);
    notifySuccess('Configuração salva!', 'Suas alterações foram salvas com sucesso.');
    setIsDialogOpen(false);
    navigate('/personalize');
  };

  const handleConfirmCancel = () => {
    notifyInfo('Operação cancelada!', 'As alterações não foram salvas.');
    setIsDialogOpen(false);
    navigate('/personalize');
  };

  const openSaveDialog = () => {
    setDialogConfig({
      title: 'Salvar Alterações',
      message: 'Você tem certeza que deseja salvar as personalizações feitas?',
      onConfirm: handleConfirmSave,
      confirmButtonText: 'Salvar',
      confirmButtonAppearance: 'primary',
    });
    setIsDialogOpen(true);
  };

  const openCancelDialog = () => {
    setDialogConfig({
      title: 'Cancelar Alterações',
      message: 'Todas as alterações não salvas serão perdidas. Deseja continuar?',
      onConfirm: handleConfirmCancel,
      confirmButtonText: 'Sim, cancelar',
      cancelButtonText: 'Voltar a edição',
      confirmButtonAppearance: 'primary',
    });
    setIsDialogOpen(true);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1: return <Step1Logo logoPreview={logoPreview} onFileSelect={handleFileSelect} />;
      case 2: return <Step2BackgroundColor formData={formData} setFormData={setFormData} />;
      case 3: return <Step3InputColor formData={formData} setFormData={setFormData} />;
      case 4: return <Step4ButtonColor formData={formData} setFormData={setFormData} />;
      case 5: return <Step5InputStyle formData={formData} setFormData={setFormData} />;
      case 6: return <Step6ButtonStyle formData={formData} setFormData={setFormData} />;
      case 7: return <Step7CriteriaDisplay formData={formData} setFormData={setFormData} />;
      default: return <Body2>Passo {currentStep} em construção.</Body2>;
    }
  };

  const currentStepDetails = stepDetails[currentStep - 1];
  const [descriptionText, captionText] = currentStepDetails.description.split('\n');

  return (
    <Screen.ScreenContainer spacing="lg" paddingX="lg" paddingY="md">
      <Screen.ScreenSlot width="full" height="fit" orientation='vertical' spacing='xs' paddingX='none' paddingY='none'>
        <LargeTitle className="text-neutral-800">Telas de Votação</LargeTitle>
        <Body2 className="text-neutral-600">
          Nessa tela, você configurará a disposição e elementos de telas para a votação.
        </Body2>
      </Screen.ScreenSlot>

      <Screen.ScreenSlot width="full" height="fit" orientation='horizontal' spacing='xs' paddingX='none' paddingY='none'>
        <PersonalizeModuleActions
          currentStep={currentStep}
          steps={personalizationSteps}
          onStepClick={handleStepClick}
        />
      </Screen.ScreenSlot>

      <div className="flex flex-col lg:flex-row lg:gap-12 w-full">
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div className="flex flex-col items-start text-left gap-1">
            <Title2 className="text-neutral-800">{currentStepDetails.title}</Title2>
            <Body2 className="text-neutral-600">{descriptionText}</Body2>
            <Body2 className="text-neutral-600">{captionText}</Body2>
          </div>

          {renderStepContent()}

          <div className="flex flex-col gap-2 w-full pt-4">
            {currentStep < totalSteps ? (
              <Button appearance="primary" size="large" onClick={handleNext}>Próximo passo</Button>
            ) : (
              <Button appearance="primary" size="large" onClick={openSaveDialog}>Salvar Personalizações</Button>
            )}
            {currentStep > 1 && (
              <Button appearance="secondary" size="large" onClick={handlePrevious}>Voltar</Button>
            )}
            {currentStep === 1 && (
              <Button appearance="secondary" size="large" onClick={openCancelDialog}>Cancelar</Button>
            )}
          </div>
        </div>

        {!isMobile && (
          <div className="w-full lg:w-1/2">
            <PreviewFrame>
              <VotingScreenPreview
                settings={formData}
                logoPreviewUrl={logoPreview}
              />
            </PreviewFrame>
          </div>
        )}
      </div>

      <ConfirmationDialog
        open={isDialogOpen}
        onCancel={() => setIsDialogOpen(false)}
        {...dialogConfig}
      />

      {isMobile && (
        <Button
          appearance="primary"
          shape="circular"
          icon={<Eye24Filled />}
          onClick={() => setIsPreviewOpen(true)}
          className="fixed bottom-18 right-4 z-50 shadow-lg"
        >
          Preview
        </Button>
      )}
      <MobilePreviewDrawer
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
      >
        <PreviewFrame>
          <VotingScreenPreview
            settings={formData}
            logoPreviewUrl={logoPreview}
          />
        </PreviewFrame>
      </MobilePreviewDrawer>

    </Screen.ScreenContainer>
  );
}