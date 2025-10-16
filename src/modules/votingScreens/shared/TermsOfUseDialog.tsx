import {
    makeStyles,
    tokens,
    Link,
    Dialog,
    DialogActions,
    DialogSurface,
    DialogTitle,
    DialogTrigger,
    Button,
} from '@fluentui/react-components';

import useMediaQuery from '../../core/hooks/useMediaQuery';

const useStyles = makeStyles({
    customDialogBody: {
        paddingTop: tokens.spacingVerticalL,
        paddingBottom: tokens.spacingVerticalL,
        paddingLeft: 0,
        paddingRight: 0,
        textAlign: 'justify',
    },
});

export default function TermsOfUseDialog() {
    const styles = useStyles();

    const isMobile = useMediaQuery('(max-width: 768px)');

    return (
        <Dialog>
            <DialogTrigger disableButtonEnhancement>
                <Link>termos de uso.</Link>
            </DialogTrigger>
            <DialogSurface style={{ width: isMobile ? 'calc(100vw - 32px)' : '550px' }}>
                <DialogTitle>Termos de Uso</DialogTitle>

                <div className={styles.customDialogBody}>
                    Aqui nós colocaremos o texto completo dos termos de uso da aplicação.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                    tincidunt, nisl sed laoreet blandit, est elit varius leo, vel
                    placerat sapien odio at quam. Duis vitae consectetur ligula.
                    Nulla facilisi. Pellentesque habitant morbi tristique senectus et
                    netus et malesuada fames ac turpis egestas.
                </div>

                <DialogActions>
                    <DialogTrigger disableButtonEnhancement>
                        <Button appearance="primary">Fechar</Button>
                    </DialogTrigger>
                </DialogActions>
            </DialogSurface>
        </Dialog>
    );
}