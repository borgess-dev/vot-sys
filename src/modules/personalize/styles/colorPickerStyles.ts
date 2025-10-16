import { makeStyles, tokens } from '@fluentui/react-components';

export const useColorPickerStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalL,
    '& .react-colorful': {
      width: '260px',
      height: '260px',
      boxShadow: 'none',
    },

    '& .react-colorful__saturation': {
    },

    '& .react-colorful__hue, & .react-colorful__alpha': {
      height: '16px',
      marginTop: tokens.spacingVerticalM,
    },

    '& .react-colorful__saturation-pointer, & .react-colorful__hue-pointer, & .react-colorful__alpha-pointer': {
      width: '20px',
      height: '20px',
      boxShadow: tokens.shadow4,
    },
  },

  row: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: tokens.spacingHorizontalS,
  },
});