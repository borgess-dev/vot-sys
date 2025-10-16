import * as React from 'react';
import {
    Card,
    CardHeader,
    CardFooter,
    Button,
    Subtitle2,
} from '@fluentui/react-components';
import {
    Eye24Filled,
    Settings24Regular,
    MegaphoneLoud24Filled,
} from '@fluentui/react-icons';

import { StatusBadge } from './StatusBadge';
import { ConfigurationSummary } from './ConfigurationSummary';
import { StyleCard } from '../../styles/PresetsPage/presetsStyles';
import type { VotingScreenCardPropTypes } from '../../types/PresetsPage/cardsPropTypes';

export const VotingScreenCard: React.FC<VotingScreenCardPropTypes> = ({ item, onButtonClick }) => {
    const styles = StyleCard();
    const isConfigured = item.status !== 'Não Configurada';
    const buttonText = isConfigured ? 'Ver Configuração' : 'Configurar';
    const buttonAppearance = 'primary';
    const buttonIcon = isConfigured ? <Eye24Filled /> : <Settings24Regular />;

    return (
        <Card className={styles.card}>
            <CardHeader className={styles.header}
                header={
                    <div className="flex items-center gap-2 pt-2">
                        <MegaphoneLoud24Filled />
                        <Subtitle2>{item.title}</Subtitle2>
                    </div>
                }
                action={<StatusBadge status={item.status} />}
            />

            <ConfigurationSummary configuration={item.configuration} />

            <CardFooter>
                <div className="flex justify-end w-full">
                    <Button
                        appearance={buttonAppearance}
                        onClick={() => onButtonClick(item.id)}
                        icon={buttonIcon}
                    >
                        {buttonText}
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
};