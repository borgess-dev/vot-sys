import type { TableRowId } from '@fluentui/react-components';

export type ClientCompanyDrawerPropTypes = {
  isOpen: boolean;
  onOpenChange: (state: boolean) => void;
  onUpdate: () => void;
  action: 'edit' | 'include';
  companyId?: TableRowId | undefined;
};
