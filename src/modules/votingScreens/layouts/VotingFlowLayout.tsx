import { Outlet } from 'react-router';
import { Screen } from '../../core/components/Screens/Screen';
import Header from '../components/Header/Header';
import logoUrl from '../../core/assets/fusion_logo.svg';

export default function VotingFlowLayout() {
  return (
    <Screen.ScreenContainer spacing="none" paddingX="xs" paddingY="none">
      <Header logoUrl={logoUrl} />
      <Outlet />
    </Screen.ScreenContainer>
  );
}