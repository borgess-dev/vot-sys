import { getAllClients } from '../services/ClientCompaniesServices';
import type { ClientCompanyItem } from '../types/ClientCompaniesTableTypes';

export default async function ClientCompanyResponseToTable(): Promise<ClientCompanyItem[]> {
  const response = await getAllClients();

  if(response.data.length === 0) {
    return [];
  }

  return response.data.map<ClientCompanyItem>((client) => ({
    id: { content: client.id },
    fantasyName: { content: client.fantasyName },
    corporateReason: { content: client.corporateReason },
    registration: { content: client.registration },
    contactEmail: { content: client.contactEmail },
    contactNumber: { content: client.contactNumber },
    responsibleName: { content: client.responsibleName },
    updatedAt: { content: client.updatedAt },
    createdAt: { content: client.createdAt },
  }));
}
