import { useEffect, useState } from 'react';
import type { PlansDrawerPropTypes } from '../types/PlansPropTypes';
import { Controller, useForm } from 'react-hook-form';
import {
  createPlanRequest,
  type CreatePlanFormData,
} from '../types/PlansAPITypes';
import { zodResolver } from '@hookform/resolvers/zod';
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
  Select,
  Spinner,
  Switch,
  Textarea,
  useRestoreFocusSource,
} from '@fluentui/react-components';
import { getPlanById, postPlan, putPlan } from '../services/PlanService';
import type { AxiosError } from 'axios';
import type { ApiError } from '../../core/types/GlobalAPITypes';
import { Dismiss20Regular, Dismiss24Regular } from '@fluentui/react-icons';

export default function PlanDrawer({
  isOpen,
  onOpenChange,
  onUpdate,
  action,
  planId,
}: PlansDrawerPropTypes) {
  const [initialFormValue] = useState<CreatePlanFormData>({
    name: '',
    description: '',
    planCategory: 'BASIC',
    price: 0.0,
    usersLimit: 0,
    activeEventsLimit: 0,
    eventVotesLimit: 0,
    technicalJudgesLimit: 0,
    personalizeVotingPage: false,
    isActive: true,
  });

  const { control, handleSubmit, reset } = useForm<CreatePlanFormData>({
    resolver: zodResolver(createPlanRequest),
    mode: 'onBlur',
    defaultValues: initialFormValue,
  });

  const [apiError, setApiError] = useState<string | undefined>(undefined);

  const [isDrawerLoading, setDrawerLoading] = useState<boolean>(false);

  const restoreFocusSourceAttributes = useRestoreFocusSource();

  const onSubmit = (data: CreatePlanFormData) => {
    if (action !== 'edit') {
      postPlan(data)
        .then(() => {
          onUpdate();
          reset(initialFormValue);
          onOpenChange(false);
        })
        .catch((error: AxiosError<ApiError>) => {
          setApiError(error.response?.data.errors[0]);
        });
    } else if (planId !== undefined) {
      putPlan(parseInt(planId.toString()), data)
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
      planId !== undefined &&
      planId !== 0 &&
      isOpen
    ) {
      setDrawerLoading(true);
      getPlanById(planId.toString()).then((response) => {
        reset(response.data);
        setDrawerLoading(false);
      });
    }
  }, [action, planId, isOpen, reset]);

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
          {action === 'edit'
            ? 'Editar Plano de Assinatura'
            : 'Novo Plano de Assinatura'}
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
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Nome do Plano"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input {...field} placeholder="Informe um Nome" />
                  </Field>
                )}
              />
              <Controller
                name="description"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Descrição"
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Textarea {...field} placeholder="Informe uma Descrição" />
                  </Field>
                )}
              />
              <Controller
                name="planCategory"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Categoria do Plano"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Select {...field} id="planCategory">
                      <option value="BASIC">Básico</option>
                      <option value="PROFESSIONAL">Profissional</option>
                      <option value="PREMIUM">Premium</option>
                      <option value="ENTERPRISE">Para Empresas</option>
                      <option value="PERSONALIZED">Personalizado</option>
                    </Select>
                  </Field>
                )}
              />
              <Controller
                name="price"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Preço"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input
                      {...field}
                      type="number"
                      placeholder="Informe um Preço"
                      value={field.value?.toString() ?? ''}
                      onChange={(_, data) => {
                        const value =
                          data.value === '' ? undefined : parseFloat(data.value);
                        field.onChange(value);
                      }}
                    />
                  </Field>
                )}
              />
              <Controller
                name="usersLimit"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Limite de Usuários"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input
                      {...field}
                      type='number'
                      value={field.value?.toString() ?? ''}
                      onChange={(_, data) => {
                        const value =
                          data.value === '' ? undefined : parseFloat(data.value);
                        field.onChange(value);
                      }}
                      placeholder="Informe um Limite de Usuários"
                    />
                  </Field>
                )}
              />
              <Controller
                name="activeEventsLimit"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Limite de Eventos Ativos"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input
                      {...field}
                      type='number'
                      value={field.value?.toString() ?? ''}
                      onChange={(_, data) => {
                        const value =
                          data.value === '' ? undefined : parseFloat(data.value);
                        field.onChange(value);
                      }}
                      placeholder="Informe um Limite de Eventos Ativos"
                    />
                  </Field>
                )}
              />
              <Controller
                name="technicalJudgesLimit"
                control={control}
                render={({ field, fieldState }) => (
                  <Field
                    label="Limite de Juízes Técnicos"
                    required
                    validationMessage={fieldState.error?.message}
                    validationState={fieldState.error ? 'error' : 'none'}
                  >
                    <Input
                      {...field}
                      type='number'
                      value={field.value?.toString() ?? ''}
                      onChange={(_, data) => {
                        const value =
                          data.value === '' ? undefined : parseFloat(data.value);
                        field.onChange(value);
                      }}
                      placeholder="Informe um Limite de Juízes Técnicos"
                    />
                  </Field>
                )}
              />
              <Body1Strong>Identificação</Body1Strong>
              <Controller
                name="personalizeVotingPage"
                control={control}
                render={({ field }) => (
                  <Switch
                    {...field}
                    checked={field.value}
                    label="Permite Personalização das Telas de Votação?"
                    labelPosition="after"
                  />
                )}
              />
              <Body1Strong>Status</Body1Strong>
              <Controller
                name="isActive"
                control={control}
                render={({ field }) => (
                  <Switch
                    {...field}
                    checked={field.value}
                    label="Ativo"
                    labelPosition="after"
                  />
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
