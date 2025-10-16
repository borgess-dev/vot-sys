import {
  Body1Strong,
  Button,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerHeaderTitle,
  Field,
  Input,
  MessageBar,
  MessageBarBody,
  MessageBarGroup,
  MessageBarTitle,
  Spinner,
  useRestoreFocusSource,
} from '@fluentui/react-components';
import { Dismiss20Regular, Dismiss24Regular } from '@fluentui/react-icons';
import type { ClientCompanyDrawerPropTypes } from '../types/ClientCompanyDrawerTypes';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createClientCompanyRequest,
  type CreateClientCompanyFormData,
} from '../types/ClientCompaniesAPITypes';
import {
  getClientById,
  postClient,
  putClient,
} from '../services/ClientCompaniesServices';
import { useEffect, useState } from 'react';
import type { AxiosError } from 'axios';
import type { ApiError } from '../../core/types/GlobalAPITypes';

export default function ClientCompanyDrawer({
  isOpen,
  onOpenChange,
  onUpdate,
  companyId,
  action,
}: ClientCompanyDrawerPropTypes) {
  const [initialFormValue] = useState({
    fantasyName: '',
    corporateReason: '',
    registration: '',
    contactEmail: '',
    contactNumber: '',
    responsibleName: '',
  });

  const { control, handleSubmit, reset } = useForm<CreateClientCompanyFormData>(
    {
      resolver: zodResolver(createClientCompanyRequest),
      mode: 'onBlur',
      defaultValues: initialFormValue,
    },
  );

  const [apiError, setApiError] = useState<string | undefined>(undefined);

  const [isDrawerLoading, setDrawerLoading] = useState<boolean>(false);

  const restoreFocusSourceAttributes = useRestoreFocusSource();

  const onSubmit = (data: CreateClientCompanyFormData) => {
    if (action !== 'edit') {
      postClient(data)
        .then(() => {
          onUpdate();
          reset(initialFormValue);
          onOpenChange(false);
        })
        .catch((error: AxiosError<ApiError>) => {
          setApiError(error.response?.data.errors[0]);
        });
    } else if (companyId !== undefined) {
      putClient(parseInt(companyId.toString()), data)
        .then(() => {
          onUpdate();
          reset(initialFormValue);
          setDrawerLoading(false);
          onOpenChange(false);
        })
        .catch((error: AxiosError<ApiError>) => {
          setApiError(error.response?.data.errors[0]);
        });
    }
  };

  useEffect(() => {
    if (
      action === 'edit' &&
      companyId !== undefined &&
      companyId !== 0 &&
      isOpen
    ) {
      setDrawerLoading(true);
      getClientById(companyId.toString()).then((response) => {
        reset(response.data);
        setDrawerLoading(false);
      });
    }
  }, [action, companyId, isOpen, reset]);

  useEffect(() => {
    if (!isOpen) {
      reset(initialFormValue);
    }
  }, [initialFormValue, isOpen, reset]);

  return (
    <Drawer
      {...restoreFocusSourceAttributes}
      type="overlay"
      separator
      open={isOpen}
      onOpenChange={(_, { open }) => onOpenChange(open)}
      position="end"
      size="medium"
    >
      <DrawerHeader>
        <DrawerHeaderTitle
          action={
            <Button
              appearance="subtle"
              aria-label="Close"
              icon={<Dismiss24Regular />}
              onClick={() => onOpenChange(false)}
            />
          }
        >
          {action === 'edit' ? 'Editar Empresa' : 'Nova Empresa'}
        </DrawerHeaderTitle>
      </DrawerHeader>

      <DrawerBody>
        {!isDrawerLoading ? (
          <div className="flex flex-col h-full">
            <form
              id="clientCompanyRegister"
              onSubmit={handleSubmit(onSubmit)}
              method="post"
              className="flex flex-col gap-2"
            >
              <Body1Strong>Identificação</Body1Strong>
              <Controller
                name="fantasyName"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Nome Fantasia"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input {...field} placeholder="Informe um Nome Fantasia" />
                  </Field>
                )}
              />
              <Controller
                name="corporateReason"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Razão Social"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input {...field} placeholder="Informe uma Razão Social" />
                  </Field>
                )}
              />
              <Controller
                name="registration"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="CPF/CNPJ"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input {...field} placeholder="Informe um CPF/CNPJ" />
                  </Field>
                )}
              />
              <Controller
                name="contactEmail"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="E-mail de Contato"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input {...field} placeholder="Informe um E-mail" />
                  </Field>
                )}
              />
              <Controller
                name="contactNumber"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Telefone de Contato"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input {...field} placeholder="Informe um Telefone" />
                  </Field>
                )}
              />
              <Controller
                name="responsibleName"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Nome do Responsável"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input {...field} placeholder="Informe um Nome" />
                  </Field>
                )}
              />
            </form>
            {apiError !== undefined && apiError !== '' && (
              <MessageBarGroup animate="exit-only">
                <MessageBar intent="error" id="1" className="mt-4">
                  <MessageBarBody>
                    <div className="flex justify-start items-center">
                      <div className="w-full">
                        <MessageBarTitle>Algo deu errado!</MessageBarTitle>
                        {apiError}
                      </div>
                      <Button
                        appearance="transparent"
                        icon={<Dismiss20Regular />}
                        onClick={() => setApiError('')}
                      />
                    </div>
                  </MessageBarBody>
                </MessageBar>
              </MessageBarGroup>
            )}
          </div>
        ) : (
          <div className="w-full h-full flex justify-center items-center">
            <Spinner />
          </div>
        )}
      </DrawerBody>
      <DrawerFooter>
        <Button appearance="primary" type="submit" form="clientCompanyRegister">
          Salvar
        </Button>
        <Button appearance="secondary" onClick={() => onOpenChange(false)}>
          Cancelar
        </Button>
      </DrawerFooter>
    </Drawer>
  );
}
