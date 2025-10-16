import {
    PaintBucket24Filled,
    Keyboard24Filled,
    ControlButton24Filled,
    CursorClick24Filled
} from '@fluentui/react-icons';

import * as React from 'react';
import { Body1 } from '@fluentui/react-components';
import { sumaryStyles } from '../../styles/PresetsPage/presetsStyles';
import type { ConfigurationSummaryPropTypes } from '../../types/PresetsPage/cardsPropTypes';
import { getSummaryItemsConfig, type SummaryItemConfig } from '../../constants/PresetsPage/CardsConstants'

const iconMap: Record<SummaryItemConfig['id'], React.ReactNode> = {
    backgroundColor: <PaintBucket24Filled />,
    inputColor: <Keyboard24Filled />,
    inputAppearance: <Keyboard24Filled />,
    buttonColor: <ControlButton24Filled />,
    buttonAppearance: <ControlButton24Filled />,
    criteriaDisplayMode: <CursorClick24Filled />,
};

export const ConfigurationSummary: React.FC<ConfigurationSummaryPropTypes> = ({ configuration }) => {
    const styles = sumaryStyles();
    const summaryConfig = getSummaryItemsConfig(configuration);
    const summaryItems = summaryConfig.map(item => ({
        ...item,
        icon: iconMap[item.id]
    }));

    return (
        <div className={styles.summaryList}>
            {summaryItems.map(item => (
                <div key={item.label} className={styles.summaryItem}>
                    {item.icon}
                    <Body1>
                        {item.label}: <span className={styles.summaryLabel}>{item.value}</span>
                    </Body1>
                </div>
            ))}
        </div>
    );
};