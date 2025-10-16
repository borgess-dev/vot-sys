import * as React from 'react';
import { useNavigate } from 'react-router';
import {
    LargeTitle,
    Body2,
    TabList,
    Tab,
    type SelectTabData,
} from '@fluentui/react-components';

import { Screen } from '../../core/components/Screens/Screen';
import { VotingScreenCard } from '../components/PresetsPage/VotingScreenCard';
import type { VotingScreenItemPropTypes } from '../types/PresetsPage/votingScreenTypes';
import { mockPresets } from '../Data/MockPresets';
import { FilterPresets } from '../constants/PresetsPage/FilterPresets';
import { useEffect } from 'react';


export const VotingScreensListPage: React.FC = () => {
    const navigate = useNavigate();
    const [screens, ] = React.useState<VotingScreenItemPropTypes[]>(mockPresets);
    const [selectedTab, setSelectedTab] = React.useState<string>('Todos');

    useEffect(() => {
        document.title = 'Tally | Telas de Votação';
    }, []);

    const handleCardClick = (id: string) => {
        navigate(`/personalize/${id}`);
    };

    const filteredScreens = screens.filter(screen => {
        if (selectedTab === 'Todos') {
            return true;
        }
        return screen.status === selectedTab;
    });

    return (
        <Screen.ScreenContainer spacing="lg" paddingX="lg" paddingY="md">
            <Screen.ScreenSlot width="full" height="fit" orientation='vertical' spacing='xs' paddingX='none' paddingY='none'>
                <LargeTitle>Telas de Votação</LargeTitle>
                <Body2 className="text-neutral-600">
                    Nessa tela, você poderá ver e configurar as Telas de Votação dos seus eventos.
                </Body2>
            </Screen.ScreenSlot>
            <Screen.ScreenSlot width="full" height="fit" orientation='horizontal' spacing='xs' paddingX='none' paddingY='none'>
                <div className={'overflow-x-auto'}>
                    <TabList
                        selectedValue={selectedTab}
                        onTabSelect={(_, data: SelectTabData) => setSelectedTab(data.value as string)}
                    >
                        {FilterPresets.map(tab => (
                            <Tab key={tab.value} value={tab.value} icon={tab.icon}>
                                {tab.label}
                            </Tab>
                        ))}
                    </TabList>
                </div>
            </Screen.ScreenSlot>
            <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
                {filteredScreens.map(item => (
                    <VotingScreenCard
                        key={item.id}
                        item={item}
                        onButtonClick={handleCardClick}
                    />
                ))}
            </main>
        </Screen.ScreenContainer>
    );
};