import { Field, Input, Button } from "@fluentui/react-components";

export default function SignUpForm() {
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
        <div className="space-y-2">
          <Field label="Nome Completo" required />
          <Input
            className="w-full"
            placeholder="Digite seu Nome Completo"
            size="medium"
          />
        </div>
        <div className="space-y-2">
          <Field label="Nome de Usuário" required />
          <Input
            className="w-full"
            placeholder="Digite seu Nome de Usuário"
            size="medium"
          />
        </div>
        <div className="space-y-2">
          <Field label="Senha" required />
          <Input
            className="w-full"
            placeholder="Digite sua Senha"
            type="password"
            size="medium"
          />
        </div>
        <div className="space-y-2">
          <Field label="Confirmação de Senha" required />
          <Input
            className="w-full"
            placeholder="Digite sua Senha novamente"
            type="password"
            size="medium"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Button appearance="primary" className="w-full" size="medium">
          Cadastrar
        </Button>
        <Button appearance="secondary" className="w-full" size="medium">
          Cancelar
        </Button>
      </div>
    </form>
  );
}
