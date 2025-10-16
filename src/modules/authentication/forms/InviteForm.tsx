import { Button, Field, Input } from '@fluentui/react-components';

export default function InviteForm() {
  return (
    <form className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="space-y-2">
          <Field label="Código de Evento" required />
          <Input
            className="w-full"
            placeholder="Digite um Código de Evento Válido"
            size="medium"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Button appearance="primary" className="w-full" size="medium">
          Entrar
        </Button>
        <Button appearance="secondary" className="w-full" size="medium">
          Cancelar
        </Button>
      </div>
    </form>
  );
}
