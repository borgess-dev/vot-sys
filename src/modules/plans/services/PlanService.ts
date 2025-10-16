import type { AxiosResponse } from 'axios';
import type {
  CreatePlanFormData,
  DeletePlansRequest,
  FindPlanResponse,
} from '../types/PlansAPITypes';
import tallyAPI from '../../core/api/tally';

export async function getAllPlans(): Promise<
  AxiosResponse<FindPlanResponse[]>
> {
  return await tallyAPI.get('/v1/plans/all');
}

export async function postPlan(
  data: CreatePlanFormData,
): Promise<AxiosResponse<FindPlanResponse>> {
  return await tallyAPI.post('/v1/plans', data);
}

export async function putPlan(
  id: number | string,
  data: CreatePlanFormData,
): Promise<AxiosResponse<FindPlanResponse>> {
  return await tallyAPI.put(`/v1/plans/${id}`, data);
}

export async function getPlanById(
  id: number | string,
): Promise<AxiosResponse<FindPlanResponse>> {
  return await tallyAPI.get(`/v1/plans/${id}`);
}

export async function deletePlans(data: DeletePlansRequest) {
  await tallyAPI.delete(`/v1/plans`, { data })
}
