import { Button } from '@fluentui/react-components';
import { useCriteriaStyles } from '../../styles/criteriaStyles';

const opinions = ['Péssimo', 'Ruim', 'Regular', 'Bom', 'Ótimo'];

interface CriterionOpinionButtonsProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CriterionOpinionButtons({ value, onChange }: CriterionOpinionButtonsProps) {
  const styles = useCriteriaStyles();

  return (
    <div className={styles.buttonGroupContainer}>
      {opinions.map(opinion => (
        <Button
          key={opinion}
          appearance={value === opinion ? 'primary' : 'outline'}
          onClick={() => onChange(opinion)}
        >
          {opinion}
        </Button>
      ))}
    </div>
  );
}