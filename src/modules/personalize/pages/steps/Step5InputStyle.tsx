import {
    RadioGroup,
    Radio,
    Field,
    Input,
    Body1,
} from '@fluentui/react-components';
import { AlertUrgent16Regular } from '@fluentui/react-icons';
import type { StepsPropTypes } from '../../types/StepsPropTypes';
import { useStep5InputStyleStyles } from '../../styles/stepsStyles';
import { INPUT_STYLE_DEFINITIONS } from '../../constants/StepsConstants';
import type { InputStyle } from '../../types/PersonalizationDataType';

export default function Step5InputStyle({ formData, setFormData }: StepsPropTypes) {
    const styles = useStep5InputStyleStyles();
    const currentStyle = formData.inputAppearance || 'outline';
    const inputColor = formData.inputColor || '#F5F5F5';

    const styleOptions = INPUT_STYLE_DEFINITIONS.map(definition => {
        const previewStyle =
            definition.value === 'filled-lighter'
                ? { backgroundColor: inputColor }
                : {};

        return {
            ...definition,
            preview: (
                <Input
                    appearance={definition.value as InputStyle}
                    style={previewStyle}
                    placeholder={`Estilo ${definition.label}`}
                    disabled
                    className={styles.previewInput}
                />
            ),
        };
    });

    const handleStyleChange = (style: InputStyle) => {
        setFormData((currentData) => ({
            ...currentData,
            inputAppearance: style,
        }));
    };


    return (
        <div className={`${styles.root} p-6 border border-neutral-200 rounded-lg min-h-[350px] w-full`}>
            <Field>
                <RadioGroup
                    className={styles.radioGroup}
                    value={currentStyle}
                    onChange={(_, data) => handleStyleChange(data.value as InputStyle)}
                >
                    {styleOptions.map(option => (
                        <Radio
                            key={option.value}
                            value={option.value}
                            label={
                                <div className={styles.radioLabel}>
                                    <span>{option.label}</span>
                                    {option.preview}
                                </div>
                            }
                        />
                    ))}
                </RadioGroup>
            </Field>
            <div className={styles.footerNote}>
                <AlertUrgent16Regular />
                <Body1>
                    <b>Atenção:</b> A legibilidade desta pré-visualização pode ser afetada pela personalização das outras sessões.
                </Body1>
            </div>
        </div>
    );
}