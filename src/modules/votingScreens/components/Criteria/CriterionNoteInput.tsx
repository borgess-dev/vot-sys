import { Input, Button } from '@fluentui/react-components';
import { AddRegular, SubtractRegular } from '@fluentui/react-icons';
import { useCriteriaStyles } from '../../styles/criteriaStyles';

interface CriterionNoteInputProps {
    value: number;
    onChange: (value: number) => void;
}

export default function CriterionNoteInput({ value, onChange }: CriterionNoteInputProps) {
    const styles = useCriteriaStyles();

    const handleIncrement = () => {
        if (value < 10) {
            onChange(value + 1);
        }
    };

    const handleDecrement = () => {
        if (value > 0) {
            onChange(value - 1);
        }
    };

    const handleTextChange = (newValue: string) => {
        let num = parseInt(newValue, 10);
        if (isNaN(num) || num < 0) num = 0;
        if (num > 10) num = 10;
        onChange(num);
    };

    return (
        <div className={styles.stepperWrapper}>
            <Button
                icon={<SubtractRegular />}
                shape="circular"
                onClick={handleDecrement}
                disabled={value <= 0}
            />
            <Input
                type="number"
                value={value.toString()}
                onChange={(_, data) => handleTextChange(data.value)}
                className={styles.noteInput}
            />
            <Button
                icon={<AddRegular />}
                shape="circular"
                onClick={handleIncrement}
                disabled={value >= 10}
            />
        </div>
    );
}