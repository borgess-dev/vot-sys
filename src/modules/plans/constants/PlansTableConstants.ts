import {
  createTableColumn,
  type TableColumnDefinition,
} from '@fluentui/react-components';
import type { PlanItem } from '../types/PlansTableTypes';

export const columns: TableColumnDefinition<PlanItem>[] = [
  createTableColumn<PlanItem>({
    columnId: 'name',
  }),
  createTableColumn<PlanItem>({
    columnId: 'planCategory',
  }),
  createTableColumn<PlanItem>({
    columnId: 'price',
  }),
  createTableColumn<PlanItem>({
    columnId: 'usersLimit',
  }),
  createTableColumn<PlanItem>({
    columnId: 'activeEventsLimit',
  }),
  createTableColumn<PlanItem>({
    columnId: 'technicalJudgesLimit',
  }),
  createTableColumn<PlanItem>({
    columnId: 'personalizeVotingPage',
  }),
  createTableColumn<PlanItem>({
    columnId: 'isActive',
  }),
  createTableColumn<PlanItem>({
    columnId: 'createdBy',
  }),
  createTableColumn<PlanItem>({
    columnId: 'creatorName',
  }),
  createTableColumn<PlanItem>({
    columnId: 'createdAt',
  }),
  createTableColumn<PlanItem>({
    columnId: 'updatedAt',
  }),
];
