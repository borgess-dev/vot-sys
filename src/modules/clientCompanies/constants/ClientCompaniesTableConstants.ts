import { createTableColumn, type TableColumnDefinition } from "@fluentui/react-components";
import type { ClientCompanyItem } from "../types/ClientCompaniesTableTypes";

export const columns: TableColumnDefinition<ClientCompanyItem>[] = [
  createTableColumn<ClientCompanyItem>({
    columnId: 'fantasyName',
  }),
  createTableColumn<ClientCompanyItem>({
    columnId: 'corporateReason',
  }),
  createTableColumn<ClientCompanyItem>({
    columnId: 'register',
  }),
  createTableColumn<ClientCompanyItem>({
    columnId: 'contactEmail',
  }),
  createTableColumn<ClientCompanyItem>({
    columnId: 'contactNumber',
  }),
  createTableColumn<ClientCompanyItem>({
    columnId: 'responsible',
  }),
  createTableColumn<ClientCompanyItem>({
    columnId: 'updatedAt',
  }),
  createTableColumn<ClientCompanyItem>({
    columnId: 'createdAt',
  }),
];
