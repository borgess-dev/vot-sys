import { makeStyles } from "@fluentui/react-components";

export const PreviewFrameStyles = makeStyles({
    frameContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
    },
    previewWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        minHeight: '580px',
        paddingTop: '1rem',
    },

    mobileChassis: {
        width: '280px',
        height: '560px',
        backgroundColor: '#1f2937',
        borderRadius: '36px',
        padding: '12px',
        boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.2)',
        animationName: {
            from: { opacity: 0, transform: 'scale(0.95)' },
            to: { opacity: 1, transform: 'scale(1)' },
        },
        animationDuration: '0.3s',
    },
    mobileScreen: {
        position: 'relative',
        height: '100%',
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: '24px',
        overflow: 'auto',
    },

    desktopWrapper: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%) scale(var(--final-scale))',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        '--final-scale': '1',
        animationName: {
            from: {
                opacity: 0,
                transform: 'translate(-50%, -50%) scale(calc(var(--final-scale) * 0.95))'
            },
            to: {
                opacity: 1,
                transform: 'translate(-50%, -50%) scale(var(--final-scale))'
            },
        },
        animationDuration: '0.3s',
        '@media (max-width: 520px)': {
            '--final-scale': '0.70',
        },
    },

    desktopScreen: {
        width: '520px',
        height: '320px',
        backgroundColor: '#ffffff',
        border: '12px solid #1f2937',
        borderRadius: '16px',
        boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.2)',
        overflow: 'auto',
    },
    standNeck: {
        width: '40px',
        height: '30px',
        background: 'linear-gradient(to bottom, #e5e7eb, #d1d5db)',
    },
    standBase: {
        width: '180px',
        height: '10px',
        borderRadius: '5px 5px 0 0',
        background: 'linear-gradient(to bottom, #d1d5db, #9ca3af)',
    },
});