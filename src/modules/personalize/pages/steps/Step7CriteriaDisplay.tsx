import {
    RadioGroup,
    Radio,
    Label,
    Field,
    Body1,
    tokens,
} from '@fluentui/react-components';

import type { StepsPropTypes } from '../../types/StepsPropTypes';
import { useStep7CriteriaDisplayStyles } from '../../styles/stepsStyles';
import { CRITERIA_DISPLAY_DEFINITIONS } from '../../constants/StepsConstants';
import type { CriteriaDisplayMode } from '../../types/PersonalizationDataType'

export default function Step7CriteriaDisplay({ formData, setFormData }: StepsPropTypes) {
    const styles = useStep7CriteriaDisplayStyles();
    const currentMode = formData.criteriaDisplayMode || 'single-page';

    const displayOptions = CRITERIA_DISPLAY_DEFINITIONS.map(definition => ({
        ...definition,
        preview: definition.value === 'single-page' ? (
            <div className={styles.previewBox}>
                <div className={styles.criterionBar} />
                <div className={styles.criterionBar} />
                <div className={styles.criterionBar} />
            </div>
        ) : (
            <div className={styles.previewBox}>
                <div className={styles.criterionBar} />
                <div className={styles.paginationDots}>
                    <div></div>
                    <div style={{ backgroundColor: tokens.colorBrandBackground }}></div>
                    <div></div>
                </div>
            </div>
        ),
    }));

    const handleModeChange = (mode: CriteriaDisplayMode) => {
        setFormData((currentData) => ({
            ...currentData,
            criteriaDisplayMode: mode,
        }));
    };

    return (
        <div className={`${styles.root} p-6 border border-neutral-200 rounded-lg min-h-[350px] w-full`}>
            <Field>
                <RadioGroup
                    className={styles.radioGroup}
                    value={currentMode}
                    onChange={(_, data) => handleModeChange(data.value as CriteriaDisplayMode)}
                >
                    {displayOptions.map(option => (
                        <Label key={option.value}>
                            <div className={styles.radioLabel}>
                                <div className="flex flex-col">
                                    <Label weight="semibold">{option.label}</Label>
                                    <Body1>{option.description}</Body1>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Radio value={option.value} />
                                    {option.preview}
                                </div>
                            </div>
                        </Label>
                    ))}
                </RadioGroup>
            </Field>
        </div>
    );
}