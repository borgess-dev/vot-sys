import { Outlet } from 'react-router';
import { Header } from '../components/Header/Header';
import { Avatar, Button, Tooltip } from '@fluentui/react-components';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Settings20Regular, SignOut20Regular } from '@fluentui/react-icons';
import LogoButton from '../components/LogoButton/LogoButton';
import { useAuth } from '../../authentication/contexts/AuthenticationContext';
import AdminSidebar from '../components/Sidebar/Sidebars/AdminSidebar';
import SuperSidebar from '../components/Sidebar/Sidebars/SuperSidebar';
import JudgeSidebar from '../components/Sidebar/Sidebars/JudgeSidebar';
import { formatAvatarInitials } from '../utils/formats';

export default function TallyDesktop() {
  const auth = useAuth();

  return (
    <div className="flex flex-row">
      <Sidebar.SidebarContainer>
        <Sidebar.SidebarSlot size="full" justify="top" spacing="xs">
          <LogoButton />

          <div className="w-4/5 h-[1px] bg-gray-300" />

          {auth?.userDetails.role === 'ROLE_ADMIN' ? (
            <AdminSidebar device="desktop" />
          ) : auth?.userDetails.role === 'ROLE_SUPER' ? (
            <SuperSidebar device="desktop" />
          ) : (
            <JudgeSidebar device="desktop" />
          )}

          <div className="w-4/5 h-[1px] bg-gray-300" />

          <Sidebar.SidebarSlot size="fit" justify="bottom" spacing="sm">
            <Tooltip
              withArrow
              content="Configurações"
              relationship="description"
              positioning="after"
            >
              <Button
                appearance="transparent"
                size="large"
                icon={<Settings20Regular className="text-blue-800" />}
              />
            </Tooltip>

            <Tooltip
              withArrow
              content="Sair"
              relationship="description"
              positioning="after"
            >
              <Button
                appearance="transparent"
                size="large"
                icon={<SignOut20Regular className="text-red-800" />}
                onClick={() => auth?.logout()}
              />
            </Tooltip>
          </Sidebar.SidebarSlot>
        </Sidebar.SidebarSlot>
      </Sidebar.SidebarContainer>
      <div className="flex flex-col flex-1">
        <Header.HeaderContainer variant="primary">
          <Header.HeaderSlot size="full" align="right">
            <Avatar
              initials={formatAvatarInitials(auth?.userDetails.name.toString())}
            />
          </Header.HeaderSlot>
        </Header.HeaderContainer>

        <div className="flex flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
