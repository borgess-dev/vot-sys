import VotingRoundContainer from './Containers/VotingRoundContainer';
import VotingRoundSlot from './Containers/VotingRoundSlot';
import AddItem from './Items/AddItem';
import Item from './Items/Item';
import VotingRoundHeader from './Slots/VotingRoundHeader';
import VotingRoundItemList from './Slots/VotingRoundItemList';
import VotingRoundMethod from './Slots/VotingRoundMethod';

export default function VotingRound() {
  return (
    <VotingRoundContainer>
      <VotingRoundSlot
        width="full"
        height="fit"
        paddingX="none"
        paddingY="none"
        orientation="vertical"
        spacing="sm"
      >
        <VotingRoundHeader />
      </VotingRoundSlot>
      <VotingRoundSlot
        width="full"
        height="fit"
        paddingX="none"
        paddingY="none"
        orientation="horizontal"
        spacing="none"
      >
        <VotingRoundMethod method="numeric"/>
      </VotingRoundSlot>

      <VotingRoundSlot
        width="full"
        height="fit"
        paddingX="none"
        paddingY="none"
        orientation="vertical"
        spacing="sm"
      >
        <VotingRoundItemList title='Critérios'>
          <Item colors='purple'/>
          <Item colors='purple'/>
          <Item colors='purple'/>
          <AddItem text='Novo Crítério' />
        </VotingRoundItemList>
      </VotingRoundSlot>
      <VotingRoundSlot
        width="full"
        height="fit"
        paddingX="none"
        paddingY="none"
        orientation="vertical"
        spacing="sm"
      >
        <VotingRoundItemList title='Métodos de Apuração'>
          <Item colors='purple'/>
          <AddItem text='Novo Método de Apuração' />
        </VotingRoundItemList>
      </VotingRoundSlot>
    </VotingRoundContainer>
  );
}
