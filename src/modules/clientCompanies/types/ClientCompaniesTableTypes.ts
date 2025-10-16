import type { GenericCell } from '../../core/types/GlobalTableTypes';

export type ClientCompanyItem = {
  id: GenericCell;
  fantasyName: GenericCell;
  corporateReason: GenericCell;
  registration: GenericCell;
  contactEmail: GenericCell;
  contactNumber: GenericCell;
  responsibleName: GenericCell;
  updatedAt: GenericCell;
  createdAt: GenericCell;
};

export type ClientCompaniesTablePropTypes = {
  loading: boolean;
  data: ClientCompanyItem[];
  onSelectionUpdate(data: number | null): void;
  onSelectionsUpdate(data: number[]): void;
};
