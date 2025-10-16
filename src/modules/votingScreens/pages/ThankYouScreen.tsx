import { useEffect } from 'react';
import { Title2, Body1, Image } from '@fluentui/react-components';
import confetti from 'canvas-confetti'
import group_logo from '../assets/group_logo.svg';
import { useThankYouStyles } from '../styles/pageCriteriaStyles';

export default function ThankYouScreen() {
    const styles = useThankYouStyles();

    useEffect(() => {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
        });
    }, []);

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.contentBlock}>
                <Image src={group_logo} alt="Agradecimento" style={{ maxHeight: '180px' }} />

                <div className={styles.textWrapper}>
                    <Title2>Obrigado por votar!</Title2>
                    <Body1>Sua participação no evento foi registrada com sucesso.</Body1>
                </div>
            </div>
        </div>
    );
}