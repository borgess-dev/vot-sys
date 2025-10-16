import { useNavigate } from 'react-router';
import { Sidebar } from '../Sidebar';
import { Tab, TabList, Tooltip } from '@fluentui/react-components';
import { ViewDesktop20Filled } from '@fluentui/react-icons';

export default function JudgeSidebar({
  device,
}: {
  device: 'desktop' | 'mobile';
}) {
  const navigate = useNavigate();

  if (device === 'mobile') {
    return (
      <Sidebar.SidebarSlot size="fit" justify="center" spacing="sm">
        <TabList
          appearance="transparent"
          size="large"
          defaultSelectedValue="clients"
        >
          <Tooltip
            withArrow
            content="Empresas Cliente"
            relationship="description"
            positioning="after"
          >
            <Tab
              value="clients"
              icon={<ViewDesktop20Filled />}
              onClick={() => navigate('/clients')}
            />
          </Tooltip>
          <Tooltip
            withArrow
            content="Empresas Cliente"
            relationship="description"
            positioning="after"
          >
            <Tab
              value="clients"
              icon={<ViewDesktop20Filled />}
              onClick={() => navigate('/clients')}
            />
          </Tooltip>
        </TabList>
      </Sidebar.SidebarSlot>
    );
  }

  return (
    <Sidebar.SidebarSlot size="full" justify="top" spacing="md">
      <TabList
        appearance="transparent"
        vertical
        size="large"
        defaultSelectedValue="clients"
      >
        <Tooltip
          withArrow
          content="Empresas Cliente"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="clients"
            icon={<ViewDesktop20Filled />}
            onClick={() => navigate('/clients')}
          />
        </Tooltip>
        <Tooltip
          withArrow
          content="Empresas Cliente"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="clients"
            icon={<ViewDesktop20Filled />}
            onClick={() => navigate('/clients')}
          />
        </Tooltip>
      </TabList>
    </Sidebar.SidebarSlot>
  );
}
