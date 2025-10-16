import { Slider, Caption1 } from '@fluentui/react-components';
import { useCriteriaStyles } from '../../styles/criteriaStyles';

interface CriterionSliderProps {
    value: number;
    onChange: (value: number) => void;
}

export default function CriterionSlider({ value, onChange }: CriterionSliderProps) {
    const styles = useCriteriaStyles();

    const formattedValue = value.toString().replace('.', ',');

    return (
        <div className={styles.sliderWrapper}>
            <Caption1 as="span" className={styles.sliderValueIndicator}>
                Nota: {formattedValue}
            </Caption1>

            <Slider
                min={0}
                max={10}
                step={0.1}
                value={value}
                onChange={(_, data) => onChange(data.value)}
                className={styles.slider}
            />
        </div>
    );
}