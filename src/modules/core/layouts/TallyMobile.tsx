import { Avatar } from '@fluentui/react-components';
import { Outlet } from 'react-router';
import { Header } from '../components/Header/Header';
import LogoButton from '../components/LogoButton/LogoButton';
import { useAuth } from '../../authentication/contexts/AuthenticationContext';
import SuperSidebar from '../components/Sidebar/Sidebars/SuperSidebar';
import JudgeSidebar from '../components/Sidebar/Sidebars/JudgeSidebar';
import AdminSidebar from '../components/Sidebar/Sidebars/AdminSidebar';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { formatAvatarInitials } from '../utils/formats';

export default function TallyMobile() {
  const auth = useAuth();

  return (
    <div className="flex flex-col h-screen">
      <Header.HeaderContainer variant="primary">
        <Header.HeaderSlot size="fit" align="center">
          <LogoButton />
        </Header.HeaderSlot>
        <Header.HeaderSlot size="full" align="right">
          <Avatar
            initials={formatAvatarInitials(auth?.userDetails.name.toString())}
          />
        </Header.HeaderSlot>
      </Header.HeaderContainer>
      <div className="flex flex-1 overflow-auto">
        <Outlet />
      </div>

      <div>
        <Sidebar.SidebarContainer>
          {auth?.userDetails.role === 'ROLE_ADMIN' ? (
            <AdminSidebar device="mobile" />
          ) : auth?.userDetails.role === 'ROLE_SUPER' ? (
            <SuperSidebar device="mobile" />
          ) : (
            <JudgeSidebar device="mobile" />
          )}
        </Sidebar.SidebarContainer>
      </div>
    </div>
  );
}
