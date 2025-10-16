import { Button } from '@fluentui/react-components';
import { ShieldError20Regular, Delete20Regular } from '@fluentui/react-icons';
import { useButtonStyles } from '../../core/styles/buttonStyles';

export default function JudgesModuleActions() {
  const styles = useButtonStyles();

  if (window.innerWidth <= 768) {
    return (
      <>
        <Button appearance="secondary" icon={<ShieldError20Regular />} />
        <Button
          appearance="secondary"
          className={styles.delete}
          icon={<Delete20Regular />}
        ></Button>
      </>
    );
  }

  return (
    <>
      <Button appearance="secondary" icon={<ShieldError20Regular />}>
        Inativar Selecionados
      </Button>
      <Button
        appearance="secondary"
        className={styles.delete}
        icon={<Delete20Regular />}
      ></Button>
    </>
  );
}
