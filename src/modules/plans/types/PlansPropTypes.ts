import type { TableRowId } from "@fluentui/react-components";

export type PlansActionsPropTypes = {
  onUpdate: () => void;
  planId: number;
  plansIds: number[];
  loading: boolean;
};

export type PlansDrawerPropTypes = {
  isOpen: boolean;
  onOpenChange: (state: boolean) => void;
  onUpdate: () => void;
  action: 'edit' | 'include';
  planId?: TableRowId | undefined;
};
