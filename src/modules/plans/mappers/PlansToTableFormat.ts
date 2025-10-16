import { getAllPlans } from '../services/PlanService';
import type { PlanItem } from '../types/PlansTableTypes';

export default async function FindPlansResponseToTable(): Promise<
  PlanItem[]
> {
  const response = await getAllPlans();

  if (response.data.length === 0) {
    return [];
  }

  return response.data.map<PlanItem>((plan) => ({
    id: { content: plan.id },
    name: { content: plan.name },
    description: { content: plan.description },
    planCategory: { content: plan.planCategory },
    price: { content: plan.price },
    usersLimit: { content: plan.usersLimit },
    activeEventsLimit: { content: plan.activeEventsLimit },
    eventVotesLimit: { content: plan.eventVotesLimit },
    technicalJudgesLimit: { content: plan.technicalJudgesLimit },
    personalizeVotingPage: { content: plan.personalizeVotingPage },
    active: { content: plan.active },
    createdBy: { content: plan.createdBy },
    creatorName: { content: plan.creatorName },
    createdAt: { content: plan.createdAt },
    updatedAt: { content: plan.updatedAt },
  }));
}
