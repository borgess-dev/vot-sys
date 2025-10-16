import { Tab, TabList, Tooltip } from '@fluentui/react-components';
import { Sidebar } from '../Sidebar';
import {
  ViewDesktop20Filled,
  MegaphoneLoud20Filled,
  Archive20Filled,
  PersonRibbon20Filled,
  CursorClick20Filled,
  PaintBucket20Filled,
  DataBarHorizontal20Regular,
} from '@fluentui/react-icons';
import { useNavigate } from 'react-router';

export default function AdminSidebar({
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
          defaultSelectedValue="dashboard"
        >
          <Tooltip
            withArrow
            content="Dashboard"
            relationship="description"
            positioning="after"
          >
            <Tab value="dashboard" icon={<ViewDesktop20Filled />} />
          </Tooltip>
          <Tooltip
            withArrow
            content="Eventos"
            relationship="description"
            positioning="after"
          >
            <Tab
              value="events"
              icon={<MegaphoneLoud20Filled />}
              onClick={() => navigate('/events')}
            />
          </Tooltip>
          <Tooltip
            withArrow
            content="Itens de Avaliação"
            relationship="description"
            positioning="after"
          >
            <Tab
              value="items"
              icon={<Archive20Filled />}
              onClick={() => navigate('/items')}
            />
          </Tooltip>
          <Tooltip
            withArrow
            content="Jurados Técnicos"
            relationship="description"
            positioning="after"
          >
            <Tab
              value="judges"
              icon={<PersonRibbon20Filled />}
              onClick={() => navigate('/judges')}
            />
          </Tooltip>
          <Tooltip
            withArrow
            content="Votação"
            relationship="description"
            positioning="after"
          >
            <Tab
              value="voting"
              icon={<CursorClick20Filled />}
              onClick={() => navigate('/votingrounds')}
            />
          </Tooltip>
          <Tooltip
            withArrow
            content="Telas de Votação"
            relationship="description"
            positioning="after"
          >
            <Tab
              value="personalize"
              icon={<PaintBucket20Filled />}
              onClick={() => navigate('/personalize')}
            />
          </Tooltip>
          <Tooltip
            withArrow
            content="Relatórios"
            relationship="description"
            positioning="after"
          >
            <Tab value="reports" icon={<DataBarHorizontal20Regular />} />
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
        defaultSelectedValue="dashboard"
      >
        <Tooltip
          withArrow
          content="Dashboard"
          relationship="description"
          positioning="after"
        >
          <Tab value="dashboard" icon={<ViewDesktop20Filled />} />
        </Tooltip>
        <Tooltip
          withArrow
          content="Eventos"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="events"
            icon={<MegaphoneLoud20Filled />}
            onClick={() => navigate('/events')}
          />
        </Tooltip>
        <Tooltip
          withArrow
          content="Itens de Avaliação"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="items"
            icon={<Archive20Filled />}
            onClick={() => navigate('/items')}
          />
        </Tooltip>
        <Tooltip
          withArrow
          content="Jurados Técnicos"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="judges"
            icon={<PersonRibbon20Filled />}
            onClick={() => navigate('/judges')}
          />
        </Tooltip>
        <Tooltip
          withArrow
          content="Votação"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="voting"
            icon={<CursorClick20Filled />}
            onClick={() => navigate('/votingrounds')}
          />
        </Tooltip>
        <Tooltip
          withArrow
          content="Telas de Votação"
          relationship="description"
          positioning="after"
        >
          <Tab
            value="personalize"
            icon={<PaintBucket20Filled />}
            onClick={() => navigate('/personalize')}
          />
        </Tooltip>
        <Tooltip
          withArrow
          content="Relatórios"
          relationship="description"
          positioning="after"
        >
          <Tab value="reports" icon={<DataBarHorizontal20Regular />} />
        </Tooltip>
      </TabList>
    </Sidebar.SidebarSlot>
  );
}
