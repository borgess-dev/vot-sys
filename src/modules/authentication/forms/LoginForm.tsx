import {
  Body1,
  Button,
  buttonClassNames,
  Divider,
  Field,
  Input,
  makeStyles,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
  Spinner,
  tokens,
  type InputOnChangeData,
  type InputProps,
} from '@fluentui/react-components';
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthenticationContext';
import {
  CheckmarkFilled,
  Dismiss20Regular,
  Eye20Regular,
  EyeOff20Regular,
} from '@fluentui/react-icons';
import { useForgotPasswordStyle } from '../styles/loginStyles';
import { useNavigate } from 'react-router';

type LoadingState = 'initial' | 'loading' | 'loaded';

const useStyles = makeStyles({
  wrapper: {
    columnGap: '15px',
    display: 'flex',
  },
  buttonNonInteractive: {
    backgroundColor: tokens.colorNeutralBackground1,
    border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
    color: tokens.colorNeutralForeground1,
    cursor: 'default',
    pointerEvents: 'none',

    [`& .${buttonClassNames.icon}`]: {
      color: tokens.colorStatusSuccessForeground1,
    },
  },
});

export default function LoginForm() {
  const styles = useStyles();
  const forgotPasswordStyles = useForgotPasswordStyle();
  const navigate = useNavigate();

  const [login, setLogin] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loadingState, setLoadingState] =
    React.useState<LoadingState>('initial');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [showError, setShowError] = useState<boolean>(false);
  const [loginFieldState, setLoginFieldState] = useState<
    'error' | 'warning' | 'success' | 'none' | undefined
  >('none');
  const [passwordFieldState, setPasswordFieldState] = useState<
    'error' | 'warning' | 'success' | 'none' | undefined
  >('none');
  const [loginFieldValidationMessage, setLoginFieldValidationMessage] =
    useState<string>('');
  const [passwordFieldValidationMessage, setPasswordFieldValidationMessage] =
    useState<string>('');

  const buttonIcon =
    loadingState === 'loading' ? (
      <Spinner size="tiny" />
    ) : loadingState === 'loaded' ? (
      <CheckmarkFilled />
    ) : null;

  const buttonClassName =
    loadingState === 'initial' ? undefined : styles.buttonNonInteractive;

  const auth = useAuth();

  const onLoginChange: InputProps['onChange'] = (
    _,
    data: InputOnChangeData,
  ) => {
    if (data.value.length === 0) {
      setLoginFieldState('error');
      setLoginFieldValidationMessage(
        'O seu Nome de Usuário ou E-mail é obrigatório!',
      );
    } else if (data.value.length > 64) {
      setLoginFieldState('error');
      setLoginFieldValidationMessage(
        'O preenchimento do campo excete o limite de caracteres!',
      );
    } else {
      setLoginFieldState('none');
      setLoginFieldValidationMessage('');
    }
    setLogin(data.value);
  };

  const onPasswordChange: InputProps['onChange'] = (
    _,
    data: InputOnChangeData,
  ) => {
    if (data.value.length === 0) {
      setPasswordFieldState('error');
      setPasswordFieldValidationMessage('A Senha é obrigatória!');
    } else {
      setPasswordFieldState('none');
      setPasswordFieldValidationMessage('');
    }
    setPassword(data.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoadingState('loading');

    auth
      ?.signIn(
        {
          login: login,
          password: password,
        },
        setError,
      )
      .finally(() => {
        setShowError(true);
        setLoadingState('initial');
      });
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <div className="space-y-2">
          <Field
            label="Nome de Usuário ou E-mail"
            required
            validationState={loginFieldState}
            validationMessage={loginFieldValidationMessage}
          >
            <Input
              className="w-full"
              placeholder="Digite seu Nome de Usuário ou E-mail"
              size="medium"
              onChange={onLoginChange}
            />
          </Field>
        </div>
        <div className="space-y-2">
          <Field
            label="Senha"
            required
            validationState={passwordFieldState}
            validationMessage={passwordFieldValidationMessage}
          >
            <Input
              className="w-full"
              placeholder="Digite sua Senha"
              type={showPassword ? 'text' : 'password'}
              size="medium"
              onChange={onPasswordChange}
              contentAfter={
                showPassword ? (
                  <EyeOff20Regular
                    className="cursor-pointer"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <Eye20Regular
                    className="cursor-pointer"
                    onClick={() => setShowPassword(true)}
                  />
                )
              }
            />
          </Field>
        </div>
        <div className="flex justify-end">
          <Button
            appearance="transparent"
            className={forgotPasswordStyles.button}
            onClick={() => navigate('/auth/recovery')}
          >
            Esqueci minha senha!
          </Button>
        </div>
      </div>
      {error !== '' && showError && (
        <MessageBar intent="error" id="1">
          <MessageBarBody>
            <div className="flex justify-start items-center">
              <div className="w-full">
                <MessageBarTitle>Algo deu errado!</MessageBarTitle>
                {error}
              </div>
              <Button
                appearance="transparent"
                icon={<Dismiss20Regular />}
                onClick={() => setShowError(false)}
              />
            </div>
          </MessageBarBody>
        </MessageBar>
      )}

      <Button
        appearance="primary"
        className={buttonClassName}
        disabledFocusable={loadingState !== 'initial'}
        icon={buttonIcon}
        size="medium"
        type="submit"
      >
        Entrar
      </Button>
      <Divider />
      <div className="flex flex-col justify-center items-center gap-2 w-full">
        <Body1 className="text-neutral-600">É seu primeiro acesso?</Body1>
        <Button className="w-full" onClick={() => navigate('/auth/invite')}>
          Entrar com Código de Evento
        </Button>
      </div>
    </form>
  );
}
