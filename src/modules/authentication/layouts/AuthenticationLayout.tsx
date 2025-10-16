import { Body2, LargeTitle } from '@fluentui/react-components';
import { Authentication } from '../components/Authentication';
import { Header } from '../../core/components/Header/Header';
import LogoButton from '../../core/components/LogoButton/LogoButton';
import { matchPath, Outlet, useLocation } from 'react-router';
import { layoutTexts } from '../utils/layoutConfig';
import type { LayoutConfig } from '../types/LayoutConfigTypes';
import { useEffect } from 'react';

export default function AuthenticationLayout() {
  const location = useLocation();

  const matchedConfig = Object.entries(layoutTexts).find(([path]) =>
    matchPath(path, location.pathname),
  );

  const layoutConfig: LayoutConfig | undefined = matchedConfig?.[1];

  useEffect(() => {
    document.title = layoutConfig?.tabTitle ?? 'Página';
  }, [layoutConfig?.tabTitle]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header.HeaderContainer variant="transparent">
        <Header.HeaderSlot size="full" align="left">
          <LogoButton />
        </Header.HeaderSlot>
      </Header.HeaderContainer>
      <Authentication.ScreenContainer>
        <Authentication.Container spacing="md">
          <Authentication.Container spacing="sm">
            <LargeTitle className="text-neutral-800">
              {layoutConfig?.title ?? 'Página'}
            </LargeTitle>
            <Body2 className="text-neutral-500">
              {layoutConfig?.description ?? 'Bem-vindo ao sistema'}
            </Body2>
          </Authentication.Container>
          <Authentication.Container spacing="md">
            <Outlet />
          </Authentication.Container>
        </Authentication.Container>
      </Authentication.ScreenContainer>
    </div>
  );
}
