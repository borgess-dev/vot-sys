import { makeStyles, tokens } from '@fluentui/react-components';

export const useStep1LogoStyles = makeStyles({
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '20px',
        width: '100%',
        height: '100%',
    },
    logoImage: {
        maxHeight: '150px',
        maxWidth: '100%',
        borderRadius: '4px',
    }
});

export const useColorStepStyles = makeStyles({
    root: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalXXL,
    },
    customColorWrapper: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalS,
    },
    popoverSurface: {
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalS}`,
        borderRadius: tokens.borderRadiusLarge,
        boxShadow: tokens.shadow8,
    },
});

export const useStep5InputStyleStyles = makeStyles({
    root: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalL,
    },
    radioGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalL,
    },
    radioLabel: {
        display: 'grid',
        gridTemplateColumns: '75px 140px',
        alignItems: 'center',
        gap: tokens.spacingHorizontalL,
        width: '100%',
    },
    previewInput: {
        width: '100%',
        height: '32px',
    },
    footerNote: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalXS,
        color: tokens.colorPaletteRedForeground1,
        marginTop: tokens.spacingVerticalL,
    },
});

export const useStep6ButtonStyleStyles = makeStyles({
    root: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalL,
    },
    radioGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalL,
    },
    radioLabel: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        gap: tokens.spacingHorizontalL,
        width: '100%',
    },
    footerNote: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalXS,
        color: tokens.colorPaletteRedForeground1,
        marginTop: tokens.spacingVerticalL,
    },
});

export const useStep7CriteriaDisplayStyles = makeStyles({
    root: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalL,
    },
    radioGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalXXL,
    },
    radioLabel: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalM,
    },
    previewBox: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        padding: '8px',
        border: `1px solid ${tokens.colorNeutralStroke1}`,
        borderRadius: tokens.borderRadiusMedium,
        backgroundColor: tokens.colorNeutralBackground3,
        height: '80px',
        width: '120px',
    },
    criterionBar: {
        width: '90%',
        height: '8px',
        backgroundColor: tokens.colorNeutralStroke1,
        borderRadius: tokens.borderRadiusSmall,
    },
    paginationDots: {
        display: 'flex',
        gap: '4px',
        marginTop: 'auto',
        '& > div': {
            width: '6px',
            height: '6px',
            backgroundColor: tokens.colorNeutralStroke1,
            borderRadius: '50%',
        }
    }
});