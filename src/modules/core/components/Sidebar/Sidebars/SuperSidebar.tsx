import { Tab, TabList, Tooltip } from '@fluentui/react-components';
import {
  BuildingFactory20Filled,
  MoneyHand20Filled,
  Signature20Filled,
  TextBulletListSquare20Filled,
} from '@fluentui/react-icons';
import { Sidebar } from '../Sidebar';
import { useLocation, useNavigate } from 'react-router';
import { useEffect, useState } from 'react';

export default function SuperSidebar({
  device,
}: {
  device: 'desktop' | 'mobile';
}) {
  const [navLocation, setNavLocation] = useState('clients');
  const location = useLocation();

  const navigate = useNavigate();

  useEffect(() => {
    const currentPath = location.pathname.replace('/', '');
    setNavLocation(currentPath || 'clients');
  }, [location]);

  return (
    <Sidebar.SidebarSlot
      size={device === 'desktop' ? 'full' : 'fit'}
      justify={device === 'desktop' ? 'top' : 'center'}
      spacing={device === 'desktop' ? 'md' : 'sm'}
    >
      <TabList
        appearance="transparent"
        vertical={device === 'desktop'}
        size="large"
        selectedValue={navLocation}
      >
        <Tooltip
          withArrow
          content="Empresas Cliente"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="clients"
            icon={<BuildingFactory20Filled />}
            onClick={() => navigate('/clients')}
          />
        </Tooltip>
        <Tooltip
          withArrow
          content="Planos de Assinatura"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="plans"
            icon={<TextBulletListSquare20Filled />}
            onClick={() => navigate('/plans')}
          />
        </Tooltip>
        <Tooltip
          withArrow
          content="Assinaturas"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="subscriptions"
            icon={<Signature20Filled />}
            onClick={() => navigate('/subscriptions')}
          />
        </Tooltip>
        <Tooltip
          withArrow
          content="Pagamentos"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="payments"
            icon={<MoneyHand20Filled />}
            onClick={() => navigate('/payments')}
          />
        </Tooltip>
      </TabList>
    </Sidebar.SidebarSlot>
  );
}
