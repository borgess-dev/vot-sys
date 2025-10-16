import { makeStyles, tokens } from "@fluentui/react-components";

export const sumaryStyles = makeStyles({
    summaryList: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingVerticalS,
        marginTop: tokens.spacingVerticalL,
        marginBottom: tokens.spacingVerticalL,
    },
    summaryItem: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalM,
        color: tokens.colorNeutralForeground2,
    },
    summaryLabel: {
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground1,
    },
});

export const BagdeStyles = makeStyles({
    badge: {
        display: 'inline-flex',
        whiteSpace: 'pre-wrap',
        textAlign: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        padding: '4px 8px',
    },
});

export const StyleCard = makeStyles({
    card: {
        backgroundColor: '#f5f5f5',
        boxShadow: `0 0 0 1px ${tokens.colorPaletteAnchorBackground2}, ${tokens.shadow8}`,
    },
    header: {
        alignItems: 'center',

    },
});