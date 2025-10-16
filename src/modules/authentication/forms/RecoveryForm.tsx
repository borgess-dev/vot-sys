import { Button, Field, Input } from "@fluentui/react-components";

export default function RecoveryForm() {
  return (
    <form className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="space-y-2">
          <Field label="E-mail" required />
          <Input
            className="w-full"
            placeholder="Digite seu E-mail"
            size="medium"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Button appearance="primary" className="w-full" size="medium">
          Enviar E-mail de Recuperação
        </Button>
        <Button appearance="secondary" className="w-full" size="medium">
          Cancelar
        </Button>
      </div>
    </form>
  );
}
