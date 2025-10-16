import { LargeTitle, Body2, type JSXElement } from '@fluentui/react-components';
import { useEffect, useState } from 'react';
import { Screen } from '../../core/components/Screens/Screen';
import ClientCompaniesActions from '../components/ClientCompaniesActions';
import ClientCompaniesTable from '../components/ClientCompaniesTable';
import ClientCompanyResponseToTable from '../mappers/ResponseToTable';
import type { ClientCompanyItem } from '../types/ClientCompaniesTableTypes';
import EmptyScreenState from '../../core/components/EmptyScreenState/EmptyScreenState';
import ClientCompanyDrawer from '../components/ClientCompanyDrawer';

export default function ClientCompaniesPage(): JSXElement {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [isPageLoading, setPageLoading] = useState<boolean>(false);
  const [showDrawer, setShowDrawer] = useState<boolean>(false);
  const [items, setItems] = useState<ClientCompanyItem[]>([]);

  const populateTable = () => {
    setPageLoading(true);

    ClientCompanyResponseToTable().then((response) => {
      setItems(response);
      setPageLoading(false);
    });
  };

  useEffect(() => {
    document.title = 'Tally | Empresas';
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
          <LargeTitle className="text-neutral-800">Empresas Cliente</LargeTitle>
          <Body2 className="text-neutral-600">
            Nessa tela, você gerenciará as Empresas Clientes Tally.
          </Body2>
        </Screen.ScreenSlot>
        <EmptyScreenState
          title="Ei, você ainda não possui Empresas Cliente cadastradas!"
          message="Você ainda não possui Empresas Cliente cadastradas, mas pode mudar isso! Clique no botão abaixo e cadastre sua primeira empresa"
          label="Cadastrar Empresa Cliente"
          callback={() => setShowDrawer(true)}
        />
        <ClientCompanyDrawer
          isOpen={showDrawer}
          onOpenChange={setShowDrawer}
          onUpdate={populateTable}
          action='include'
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
        <LargeTitle className="text-neutral-800">Empresas Cliente</LargeTitle>
        <Body2 className="text-neutral-600">
          Nessa tela, você gerenciará as Empresas Clientes Tally.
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
        <ClientCompaniesActions
          onUpdate={populateTable}
          companyId={selectedId ?? 0}
          companiesIds={selectedIds}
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
          <ClientCompaniesTable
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
