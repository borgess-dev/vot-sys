import { makeStyles } from '@fluentui/react-components';

export const useButtonStyles = makeStyles({
  delete: {
    backgroundColor: '#9F0712',
    padding: '0 1.5rem 0 1.5rem',
    color: 'white',
    ':hover': {
      backgroundColor: '#C10007',
      color: 'white',
    },
  },
  register: {
    backgroundColor: '#193CB8',
    color: 'white',
    ':hover': {
      backgroundColor: '#1447E6',
      color: 'white',
    },
  },
});
