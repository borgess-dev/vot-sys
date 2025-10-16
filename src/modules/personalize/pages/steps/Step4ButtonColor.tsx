import { useState } from 'react';
import {
  RadioGroup,
  Radio,
  Input,
  ColorSwatch,
  Field,
  Popover,
  PopoverTrigger,
  PopoverSurface,
  Button,
  Tooltip,
} from '@fluentui/react-components';
import { PaintBrushSparkleRegular } from '@fluentui/react-icons';
import { PREDEFINED_COLORS } from '../../constants/StepsConstants';
import { useColorStepStyles } from '../../styles/stepsStyles';
import type { StepsPropTypes } from '../../types/StepsPropTypes';
import CustomColorPicker from '../../components/ColorPicker/ColorPicker';

export default function Step4ButtonColor({ formData, setFormData }: StepsPropTypes) {
  const styles = useColorStepStyles();
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const currentColor = formData.buttonColor || PREDEFINED_COLORS[1].hex;
  const findPredefined = PREDEFINED_COLORS.find(
    c => c.hex.toLowerCase() === (currentColor || '').toLowerCase()
  );
  const activeOption = findPredefined ? findPredefined.name : 'custom';
  const handleColorChange = (newColor: string) => {
    if (typeof newColor !== 'string') return;
    const formattedColor = newColor.startsWith('#') ? newColor : `#${newColor}`;
    setFormData(currentData => ({
      ...currentData,
      buttonColor: formattedColor,
    }));
    setIsPickerOpen(false);
  };

  const handleCancel = () => {
    setIsPickerOpen(false);
  };

  return (
    <div className={`${styles.root} p-6 border border-neutral-200 rounded-lg min-h-[350px] w-full`}>
      <Field>
        <RadioGroup
          value={activeOption}
          onChange={(_, data) => {
            const selectedValue = data.value;
            if (selectedValue === 'custom') {
              handleColorChange('#2996c9ff');
            } else {
              const color = PREDEFINED_COLORS.find(c => c.name === selectedValue);
              if (color) {
                handleColorChange(color.hex);
              }
            }
          }}
        >
          {PREDEFINED_COLORS.map(color => (
            <Radio
              key={color.name}
              value={color.name}
              label={
                <div className="flex items-center gap-2">
                  <ColorSwatch color={color.hex} value={color.hex} />
                  <span>{color.name}</span>
                </div>
              }
            />
          ))}
          <Radio value="custom" label="Outra cor (personalizada)" />
        </RadioGroup>
      </Field>

      {activeOption === 'custom' && (
        <Field
          label="Cor personalizada (Hexadecimal)"
          className="w-full max-w-xs"
        >
          <Popover
            open={isPickerOpen}
            onOpenChange={(_, data) => setIsPickerOpen(data.open)}
            trapFocus
          >
            <div className={styles.customColorWrapper}>
              <Input
                placeholder="#0078D4"
                value={currentColor}
                maxLength={7}
                onChange={(_, data) => handleColorChange(data.value)}
                contentBefore={<ColorSwatch color={currentColor} value={currentColor} />}
                contentAfter={
                  <PopoverTrigger>
                    <PopoverTrigger>
                      <Tooltip content="Abrir seletor de cores" relationship="label">
                        <Button
                          icon={<PaintBrushSparkleRegular />}
                          appearance="subtle"
                          aria-label="Abrir seletor de cores"
                        />
                      </Tooltip>
                    </PopoverTrigger>
                  </PopoverTrigger>
                }
              />
            </div>
            <PopoverSurface className={styles.popoverSurface}>
              <CustomColorPicker
                color={currentColor}
                onColorChange={handleColorChange}
                onCancel={handleCancel}
              />
            </PopoverSurface>
          </Popover>
        </Field>
      )}
    </div>
  );
}