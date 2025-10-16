import { makeStyles, tokens } from '@fluentui/react-components';

export const useWelcomeScreenStyles = makeStyles({
    headerText: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: tokens.spacingVerticalXS,
        textAlign: 'center',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalL,
        width: '100%',
        maxWidth: '480px',
        margin: '0 auto',
    },
    field: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalXS,
    },
    errorMessage: {
        color: tokens.colorPaletteRedForeground1,
        fontSize: tokens.fontSizeBase200,
        marginTop: tokens.spacingVerticalXXS,
    },
});

export const usePageCriteriaStyles = makeStyles({
    pageWrapper: {
        width: '100%',
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalL}`,
        boxSizing: 'border-box',
        backgroundColor: tokens.colorNeutralBackground2,
    },

    listWrapper: {
        backgroundColor: tokens.colorNeutralBackground2,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: tokens.spacingVerticalXXL,
        padding: tokens.spacingVerticalXXL,
        boxSizing: 'border-box',
    },

    pageHeaderGroup: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        gap: tokens.spacingVerticalS,
    },
    pageSubheading: {
        textAlign: 'center',
    },
    topHeaderBar: {
        backgroundColor: tokens.colorBrandBackground,
        color: tokens.colorNeutralForegroundOnBrand,
        borderRadius: tokens.borderRadiusLarge,
        padding: '5px 15px',
        textAlign: 'center',
        width: '100%',
        maxWidth: '640px',
    },
    cardContainer: {
        width: '100%',
        flexGrow: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: tokens.spacingVerticalXXL,
    },
    mainCard: {
        backgroundColor: tokens.colorNeutralBackground3,
        boxShadow: tokens.shadow8,
        width: '100%',
        maxWidth: '640px',
        padding: tokens.spacingVerticalL,
        display: 'flex',
        flexDirection: 'column',
    },
    cardContentWrapper: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        flexGrow: 1,
        gap: tokens.spacingVerticalXXL,
    },
    cardBody: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalL,
        paddingTop: tokens.spacingVerticalL,
    },
    cardHeader: {
        paddingBottom: tokens.spacingVerticalL,
    },
    cardHeaderCounter: {
        color: tokens.colorNeutralForeground2,
    },
    cardFooter: {
        display: 'flex',
        paddingTop: tokens.spacingVerticalL,
        width: '100%',
        justifyContent: 'center',
    },
    backButton: {
        minWidth: '32px',
        height: '32px',
    },
    submitButton: {
        width: '100%',
        maxWidth: '640px',
    }
});

export const useThankYouStyles = makeStyles({
    pageWrapper: {
        width: '100%',
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: tokens.colorNeutralBackground2,
        padding: tokens.spacingHorizontalL,
        boxSizing: 'border-box',
    },
    contentBlock: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: tokens.spacingVerticalXXL,
    },
    textWrapper: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: tokens.spacingVerticalS,
    }
});