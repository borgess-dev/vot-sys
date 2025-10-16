import { LargeTitle, Body2, type JSXElement } from '@fluentui/react-components';
import { useEffect, useState } from 'react';
import { Screen } from '../../core/components/Screens/Screen';
import EmptyScreenState from '../../core/components/EmptyScreenState/EmptyScreenState';
import FindPlansResponseToTable from '../mappers/PlansToTableFormat';
import type { PlanItem } from '../types/PlansTableTypes';
import PlansTable from '../components/PlansTable';
import PlanDrawer from '../components/PlansDrawer';
import PlanActions from '../components/PlansActions';

export default function PlansPage(): JSXElement {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [isPageLoading, setPageLoading] = useState<boolean>(false);
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [items, setItems] = useState<PlanItem[]>([]);

  const populateTable = () => {
    setPageLoading(true);

    FindPlansResponseToTable().then((response) => {
      setItems(response);
      setPageLoading(false);
    });
  };

  useEffect(() => {
    document.title = 'Tally | Planos de Assinatura';
    populateTable();
  }, []);

  if (items.length === 0 && !isPageLoading) {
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
          <LargeTitle className="text-neutral-800">
            Planos de Assinatura
          </LargeTitle>
          <Body2 className="text-neutral-600">
            Nessa tela, você gerenciará os Planos de Assinatura Tally.
          </Body2>
        </Screen.ScreenSlot>
        <EmptyScreenState
          title="Ei, você ainda não possui Planos de Assinatura cadastrados!"
          message="Você ainda não possui Planos de Assinatura cadastrados, mas pode mudar isso! Clique no botão abaixo e cadastre seu primeiro plano."
          label="Cadastrar Plano de Assinatura"
          callback={() => setShowDrawer(true)}
        />
        <PlanDrawer
          isOpen={showDrawer}
          onOpenChange={setShowDrawer}
          onUpdate={populateTable}
          action="include"
        />
      </Screen.ScreenContainer>
    );
  }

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
        <LargeTitle className="text-neutral-800">
          Planos de Assinatura
        </LargeTitle>
        <Body2 className="text-neutral-600">
          Nessa tela, você gerenciará os Planos de Assinatura Tally.
        </Body2>
      </Screen.ScreenSlot>
      <Screen.ScreenSlot
        width="full"
        height="fit"
        orientation="vertical"
        spacing="md"
        paddingX="none"
        paddingY="none"
      >
        <PlanActions
          onUpdate={populateTable}
          planId={selectedId ?? 0}
          plansIds={selectedIds}
          loading={isPageLoading}
        />

        <Screen.ScreenSlot
          width="full"
          height="fit"
          orientation="horizontal"
          spacing="sm"
          paddingX="none"
          paddingY="none"
        >
          <PlansTable
            data={items}
            onSelectionUpdate={setSelectedId}
            onSelectionsUpdate={setSelectedIds}
            loading={isPageLoading}
          />
        </Screen.ScreenSlot>
      </Screen.ScreenSlot>
    </Screen.ScreenContainer>
  );
}
