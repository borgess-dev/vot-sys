import {
    RadioGroup,
    Radio,
    Field,
    Button,
    Body1,
} from '@fluentui/react-components';
import { AlertUrgent16Regular } from '@fluentui/react-icons';
import type { StepsPropTypes } from '../../types/StepsPropTypes';
import { BUTTON_STYLE_DEFINITIONS } from '../../constants/StepsConstants';
import { useStep6ButtonStyleStyles } from '../../styles/stepsStyles';
import type { ButtonAppearance } from '../../types/PersonalizationDataType';

export default function Step6ButtonStyle({ formData, setFormData }: StepsPropTypes) {
    const styles = useStep6ButtonStyleStyles();
    const currentStyle = formData.buttonAppearance || 'primary';

    const styleOptions = BUTTON_STYLE_DEFINITIONS.map(definition => {
        const { value } = definition;

        let appearanceProp: 'primary' | 'outline' | 'subtle' = 'primary';
        const styleProp: React.CSSProperties = {};

        if (value === 'outline' || value === 'subtle') {
            appearanceProp = value;
        } else if (value === 'elevated') {
            appearanceProp = 'primary';
            styleProp.boxShadow = '0 2px 4px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.08)';
            styleProp.transform = 'translateY(-1px)';
        } else if (value === 'soft') {
            appearanceProp = 'primary';
            styleProp.borderRadius = '99px';
        }

        return {
            ...definition,
            preview: (
                <Button appearance={appearanceProp} style={styleProp} disabled>
                    Exemplo
                </Button>
            ),
        };
    });

    const handleStyleChange = (style: ButtonAppearance) => {
        setFormData((currentData) => ({
            ...currentData,
            buttonAppearance: style,
        }));
    };

    return (
        <div className={`${styles.root} p-6 border border-neutral-200 rounded-lg min-h-[350px] w-full`}>
            <Field>
                <RadioGroup
                    className={styles.radioGroup}
                    value={currentStyle}
                    onChange={(_, data) => handleStyleChange(data.value as ButtonAppearance)}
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