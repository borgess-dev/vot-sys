import type { GenericCell } from '../../core/types/GlobalTableTypes';

export type PlanItem = {
  id: GenericCell;
  name: GenericCell;
  description: GenericCell;
  planCategory: GenericCell;
  price: GenericCell;
  usersLimit: GenericCell;
  activeEventsLimit: GenericCell;
  eventVotesLimit: GenericCell;
  technicalJudgesLimit: GenericCell;
  personalizeVotingPage: GenericCell;
  active: GenericCell;
  createdBy: GenericCell;
  creatorName: GenericCell;
  createdAt: GenericCell;
  updatedAt: GenericCell;
};

export type PlansTablePropTypes = {
  loading: boolean;
  data: PlanItem[];
  onSelectionUpdate(data: number | null): void;
  onSelectionsUpdate(data: number[]): void;
};
