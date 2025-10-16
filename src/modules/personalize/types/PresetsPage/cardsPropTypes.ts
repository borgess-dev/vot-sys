import type { VotingScreenItemPropTypes } from '../../types/PresetsPage/votingScreenTypes';

export type ConfigurationSummaryPropTypes = {
    configuration: VotingScreenItemPropTypes['configuration'];
}

export type VotingScreenCardPropTypes = {
    item: VotingScreenItemPropTypes;
    onButtonClick: (id: string) => void;
}
