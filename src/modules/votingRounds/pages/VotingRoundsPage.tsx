import { LargeTitle, Body2, TabList, Tab } from '@fluentui/react-components';
import { Screen } from '../../core/components/Screens/Screen';
import { Person20Filled, PersonRibbon20Filled } from '@fluentui/react-icons';
import { useEffect } from 'react';
import VotingRound from '../components/Round/VotingRound';

export default function VotingRoundsPage() {
  useEffect(() => {
    document.title = 'Tally | Rodadas de Votação';
  }, []);

  return (
    <Screen.ScreenContainer spacing="lg" paddingX="lg" paddingY="md">
      <Screen.ScreenSlot
        width="full"
        height="fit"
        orientation="vertical"
        spacing="xs"
        paddingX="none"
        paddingY="none"
      >
        <LargeTitle className="text-neutral-800">Rodadas de Votação</LargeTitle>
        <Body2 className="text-neutral-600">
          Nessa tela, você gerenciará e configurará as suas rodadas de votação.
        </Body2>
      </Screen.ScreenSlot>
      <Screen.ScreenSlot
        width="full"
        height="fit"
        orientation="horizontal"
        spacing="xs"
        paddingX="none"
        paddingY="none"
      >
        <TabList
          defaultSelectedValue="public"
          size="medium"
          appearance="transparent"
        >
          <Tab value="public" icon={<Person20Filled />}>
            Votação Popular
          </Tab>
          <Tab value="judges" icon={<PersonRibbon20Filled />}>
            Votação Técnica
          </Tab>
        </TabList>
      </Screen.ScreenSlot>
      <Screen.ScreenSlot
        width="fit"
        height="full"
        orientation="horizontal"
        spacing="sm"
        paddingX="none"
        paddingY="none"
      >
        <VotingRound />
        <VotingRound />
        <VotingRound />
      </Screen.ScreenSlot>
    </Screen.ScreenContainer>
  );
}
