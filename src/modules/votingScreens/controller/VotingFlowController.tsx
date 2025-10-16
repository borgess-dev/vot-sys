import { useState } from 'react';

import WelcomeScreen from '../pages/WelcomeScreeen';
import CriteriaPage from '../pages/CriteriaPage';
import ThankYouScreen from '../pages/ThankYouScreen';
import { mockCriteria } from '../data/MockCriteria';


export default function VotingFlowController() {
    const [flowStep, setFlowStep] = useState('welcome');

    const [userData, setUserData] = useState(null);

    const displayMode = 'one-per-page'; //TODO: Mude para 'single-page' para testar o outro layout.

    const handleWelcomeSubmit = (data: any) => {
        console.log('Dados do usuário recebidos:', data);
        setUserData(data);
        setFlowStep('criteria');
    };

    const handleVotingComplete = (votes: any) => {
        console.log('Votação finalizada! Votos recebidos:', votes);
        console.log('Dados do usuário que votou:', userData);
        setFlowStep('thankyou');
    };

    if (flowStep === 'welcome') {
        return <WelcomeScreen onSubmit={handleWelcomeSubmit} />;
    }

    if (flowStep === 'criteria') {
        return (
            <CriteriaPage
                criteria={mockCriteria}
                displayMode={displayMode}
                onComplete={handleVotingComplete}
            />
        );
    }

    if (flowStep === 'thankyou') {
        return <ThankYouScreen />;
    }

    return <div>Carregando...</div>;
}