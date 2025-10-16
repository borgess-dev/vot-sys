import * as z from 'zod';

export type FindPlanResponse = {
  id: number;
  name: string;
  description: string;
  planCategory:
    | 'BASIC'
    | 'PROFESSIONAL'
    | 'PREMIUM'
    | 'ENTERPRISE'
    | 'PERSONALIZED';
  price: number;
  usersLimit: number;
  activeEventsLimit: number;
  eventVotesLimit: number;
  technicalJudgesLimit: number;
  personalizeVotingPage: boolean;
  active: boolean;
  createdBy: number;
  creatorName: string;
  createdAt: Date;
  updatedAt: Date;
};

export const createPlanRequest = z.object({
  name: z
    .string()
    .min(1, 'O Nome do Plano de Assinatura é muito curto!')
    .max(64, 'O Nome do Plano de Assinatura é muito longo!'),
  description: z.string(),
  planCategory: z.enum([
    'BASIC',
    'PROFESSIONAL',
    'PREMIUM',
    'ENTERPRISE',
    'PERSONALIZED',
  ]),
  price: z
    .number()
    .nonnegative('O Preço do Plano deve ser um valor positivo!')
    .nonoptional('O Preço do Plano de Assinatura é obrigatório!'),
  usersLimit: z
    .number()
    .nonnegative('O Limite de Usuários não pode ser negativo!')
    .nonoptional('O Limite de Usuários é obrigatório!'),
  activeEventsLimit: z
    .number()
    .nonnegative('O Limite de Eventos Ativos não pode ser negativo!')
    .nonoptional('O Limite de Eventos Ativos é obrigatório!'),
  eventVotesLimit: z
    .number()
    .nonnegative('O Limite de Votos por Evento não pode ser negativo!')
    .nonoptional('O Limite de Votos por Evento é obrigatório!'),
  technicalJudgesLimit: z
    .number()
    .nonnegative(
      'O Limite de Jurados Técnicos por Evento não pode ser negativo!',
    )
    .nonoptional('O Limite de Jurados Técnicos por Evento é obrigatório!'),
  personalizeVotingPage: z
    .boolean()
    .nonoptional(
      'É necessário indicar se o Plano permite ou não a personalização das telas de votação!',
    ),
  isActive: z
    .boolean()
    .nonoptional('É necessário indicar se o Plano está ativo!'),
});

export type DeletePlansRequest = {
  ids: number[];
};

export type CreatePlanFormData = z.infer<typeof createPlanRequest>;
