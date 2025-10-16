import * as React from 'react';
import { Badge } from '@fluentui/react-components';
import { BagdeStyles } from '../../styles/PresetsPage/presetsStyles';
import type { StatusBadgePropTypes } from '../../types/PresetsPage/votingScreenTypes';
import { statusToBadgeColor } from '../../types/PresetsPage/votingScreenTypes';

export const StatusBadge: React.FC<StatusBadgePropTypes> = ({ status }) => {
    const styles = BagdeStyles();
    const badgeColor = statusToBadgeColor[status];

    return (
        <Badge
            appearance="tint"
            color={badgeColor}
            className={styles.badge}
        >
            {status}
        </Badge>
    );
};