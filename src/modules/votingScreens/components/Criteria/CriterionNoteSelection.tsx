import { Button } from '@fluentui/react-components';
import { useCriteriaStyles } from '../../styles/criteriaStyles';

const notes = Array.from({ length: 11 }, (_, i) => i);

interface CriterionNoteSelectionProps {
  value: number;
  onChange: (value: number) => void;
}

export default function CriterionNoteSelection({ value, onChange }: CriterionNoteSelectionProps) {
  const styles = useCriteriaStyles();

  return (
    <div className={styles.buttonGroupContainer}>
      {notes.map(note => (
        <Button
          key={note}
          appearance={value === note ? 'primary' : 'outline'}
          onClick={() => onChange(note)}
          shape="rounded"
          className={styles.noteSelectionButton}
        >
          {note}
        </Button>
      ))}
    </div>
  );
}