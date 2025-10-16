import { makeStyles, tokens, shorthands } from '@fluentui/react-components';

export const useCriteriaStyles = makeStyles({
    centeredContainer: {
        display: 'flex',
        justifyContent: 'center',
        paddingTop: tokens.spacingVerticalL,
    },
    buttonGroupContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: tokens.spacingHorizontalS,
        paddingTop: tokens.spacingVerticalL,
    },
    noteSelectionButton: {
        minWidth: '40px',
        '&:not([aria-pressed=true]):not(:hover)': {
            ...shorthands.border('1px', 'solid', tokens.colorNeutralStroke2),
        }
    },
    stepperWrapper: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: tokens.spacingHorizontalS,
        paddingTop: tokens.spacingVerticalL,
    },
    noteInput: {
        width: '70px',
        textAlign: 'center',
    },
    sliderWrapper: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: tokens.spacingVerticalM,
        width: '100%',
        paddingTop: tokens.spacingVerticalL,
        position: 'relative',
    },
    sliderValueIndicator: {
        position: 'absolute',
        top: '-10px',
        right: '0',
        backgroundColor: tokens.colorBrandBackground,
        color: tokens.colorNeutralForegroundOnBrand,
        padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
        borderRadius: tokens.borderRadiusMedium,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
    },
    slider: {
        width: '100%',
        maxWidth: '500px',
        '& .fui-Slider-mark': {
            display: 'none',
        },
    },
});