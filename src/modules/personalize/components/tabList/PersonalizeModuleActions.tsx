import { TabList, Tab, Text } from '@fluentui/react-components';
import StepIcon from './StepIcon';
import type { PersonalizeModuleActionsPropTypes } from '../../types/PersonalizeModulePropTypes';
import useMediaQuery from '../../../core/hooks/useMediaQuery';

export default function PersonalizeModuleActions({
  currentStep,
  steps,
  onStepClick,
}: PersonalizeModuleActionsPropTypes) {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <div className="w-full overflow-x-auto">
      <TabList
        selectedValue={currentStep}
        onTabSelect={(_, data) => onStepClick(data.value as number)}
        appearance="subtle"
        size='large'
        vertical={false}
      >
        {steps.map((stepName, index) => {
          const stepNumber = index + 1;
          const isActive = currentStep === stepNumber;

          const shouldShowText = !isMobile || isActive;

          return (
            <Tab
              key={stepNumber}
              value={stepNumber}
              icon={<StepIcon number={stepNumber} isActive={isActive} />}
            >
              {shouldShowText && (
                <Text weight={isActive ? 'semibold' : 'regular'}>
                  {stepName}
                </Text>
              )}
            </Tab>
          );
        })}
      </TabList>
    </div>
  );
}