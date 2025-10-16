import type { AxiosError, AxiosResponse } from "axios";
import tallyAPI from "../../core/api/tally";
import type { CreateClientCompanyFormData, DeleteClientCompaniesRequest, FindClientCompanyResponse } from "../types/ClientCompaniesAPITypes";
import type { ApiError } from "../../core/types/GlobalAPITypes";

export async function getAllClients(): Promise<AxiosResponse<FindClientCompanyResponse[], AxiosError<ApiError>>> {
  return await tallyAPI.get('/v1/clients/all');
}

export async function postClient(data: CreateClientCompanyFormData): Promise<AxiosResponse<FindClientCompanyResponse, AxiosError<ApiError>>> {
  return await tallyAPI.post('/v1/clients', data);
}

export async function putClient(id: number, data: CreateClientCompanyFormData): Promise<AxiosResponse<FindClientCompanyResponse, AxiosError<ApiError>>> {
  return await tallyAPI.put(`/v1/clients/${id}`, data)
}

export async function getClientById(id: number | string): Promise<AxiosResponse<FindClientCompanyResponse, AxiosError<ApiError>>> {
  return await tallyAPI.get(`/v1/clients/${id}`);
}

export async function deleteClientsById(data: DeleteClientCompaniesRequest) {
  return await tallyAPI.delete('/v1/clients', { data })
}
