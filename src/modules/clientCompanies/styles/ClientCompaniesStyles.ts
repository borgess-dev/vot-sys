import { makeStyles } from '@fluentui/react-components';

export const useSkeletonStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'row',
    gap: '8px',
  },
  rootTable: {
    display: 'flex',
    flex: 1,
    width: '100%',
    flexDirection: 'column',
    gap: '4px',
  },
  common: {
    width: '8rem',
    height: '32px',
  },
  iconButton: {
    width: '2rem',
    height: '32px',
  },
  tableHeader: {
    width: '100%',
    height: '3rem',
  },
  tableRow: {
    width: '100%',
    height: '2rem',
  },
});
