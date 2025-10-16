import { Button } from '@fluentui/react-components';
import {
  Add20Regular,
  Edit20Regular,
  ShieldError20Regular,
  Delete20Regular,
} from '@fluentui/react-icons';
import { useButtonStyles } from '../../core/styles/buttonStyles';

export default function EventsModuleActions() {
  const styles = useButtonStyles();

  if (window.innerWidth <= 768) {
    return (
      <>
        <Button
          appearance="primary"
          icon={<Add20Regular />}
          className={styles.register}
        >
          Cadastrar Evento
        </Button>
        <Button appearance="secondary" icon={<Edit20Regular />}/>
        <Button appearance="secondary" icon={<ShieldError20Regular />}/>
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
      <Button
        appearance="primary"
        icon={<Add20Regular />}
        className={styles.register}
      >
        Cadastrar Evento
      </Button>
      <Button appearance="secondary" icon={<Edit20Regular />}>
        Editar Selecionado
      </Button>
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
