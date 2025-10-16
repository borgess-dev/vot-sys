import type { VotingScreenItemPropTypes } from "../../types/PresetsPage/votingScreenTypes";

export type SummaryItemConfig = {
    id: string;
    label: string;
    value: string | undefined;
};

export const getSummaryItemsConfig = (
    configuration: VotingScreenItemPropTypes['configuration']
): SummaryItemConfig[] => {
    return [
        { id: 'backgroundColor', label: 'Cor de Fundo', value: configuration.backgroundColor },
        { id: 'inputColor', label: 'Cor dos Inputs', value: configuration.inputColor },
        { id: 'inputAppearance', label: 'Estilo dos Inputs', value: configuration.inputAppearance },
        { id: 'buttonColor', label: 'Cor do Botão', value: configuration.buttonColor },
        { id: 'buttonAppearance', label: 'Estilo do Botão', value: configuration.buttonAppearance },
        { id: 'criteriaDisplayMode', label: 'Critério', value: configuration.criteriaDisplayMode },
    ];
};

