import { createBrowserRouter } from 'react-router';
import AuthenticationLayout from '../../authentication/layouts/AuthenticationLayout';
import LoginForm from '../../authentication/forms/LoginForm';
import InviteForm from '../../authentication/forms/InviteForm';
import SignUpForm from '../../authentication/forms/SignUpForm';
import RecoveryForm from '../../authentication/forms/RecoveryForm';
import TallyLayout from '../layouts/TallyLayout';
import JudgesPage from '../../judges/pages/JudgesPage';
import ItemsPage from '../../items/pages/ItemsPage';
import EventsPage from '../../events/pages/EventsPage';
import VotingRoundsPage from '../../votingRounds/pages/VotingRoundsPage';
import PersonalizePage from '../../personalize/pages/steps/PersonalizePage';
import { VotingScreensListPage } from '../../personalize/pages/PresetsPage';

import VotingFlowController from '../../votingScreens/controller/VotingFlowController';
import VotingFlowLayout from '../../votingScreens/layouts/VotingFlowLayout';

export const router = createBrowserRouter([
  {
    path: 'vote',
    Component: VotingFlowLayout,
    children: [
      {
        index: true, 
        Component: VotingFlowController,
      },
    ],
  },
  {
    path: 'auth',
    Component: AuthenticationLayout,
    children: [
      {
        path: 'signin',
        Component: LoginForm,
      },
      {
        path: 'invite',
        Component: InviteForm,
      },
      {
        path: 'signup',
        Component: SignUpForm,
      },
      {
        path: 'recovery',
        Component: RecoveryForm,
      },
    ],
  },
  
  {
    path: '/',
    Component: TallyLayout,
    children: [
      {
        path: 'events',
        Component: EventsPage,
      },
      {
        path: 'items',
        Component: ItemsPage,
      },
      {
        path: 'judges',
        Component: JudgesPage,
      },
      {
        path: 'votingrounds',
        Component: VotingRoundsPage,
      },
      {
        path: 'personalize',
        Component: VotingScreensListPage, 
      },
      {
        path: 'personalize/:screenId',
        Component: PersonalizePage,
      },
    ],
  },
]);
