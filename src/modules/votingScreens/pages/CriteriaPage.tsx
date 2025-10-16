import { useState } from 'react';
import { Body1, Subtitle1, Subtitle2, Button, Card, CardHeader, CardFooter, Body1Strong, Caption1 } from '@fluentui/react-components';
import { ChevronLeftRegular } from '@fluentui/react-icons';

import CriterionNoteInput from '../components/Criteria/CriterionNoteInput';
import CriterionNoteSelection from '../components/Criteria/CriterionNoteSelection';
import CriterionOpinionButtons from '../components/Criteria/CriterionOpinionButtons';
import CriterionSlider from '../components/Criteria/CriterionSlider';

import type { CriteriaPageProps, Criterion } from '../types/criteriaTypes';
import { usePageCriteriaStyles } from '../styles/pageCriteriaStyles'

const CriterionInput = ({ criterion, value, onChange }: { criterion: Criterion; value: any; onChange: (value: any) => void }) => {
    switch (criterion.type) {
        case 'note-input':
            return <CriterionNoteInput value={value || 0} onChange={onChange} />;
        case 'note-selection':
            return <CriterionNoteSelection value={value !== undefined ? value : -1} onChange={onChange} />;
        case 'opinion':
            return <CriterionOpinionButtons value={value || ''} onChange={onChange} />;
        case 'slider':
            return <CriterionSlider value={value || 0} onChange={onChange} />;
        default:
            return <div>Tipo de critério desconhecido.</div>;
    }
};

export default function CriteriaPage({ criteria, displayMode, onComplete }: CriteriaPageProps) {
    const styles = usePageCriteriaStyles();
    const [votes, setVotes] = useState<Record<string, any>>({});
    const [currentStep, setCurrentStep] = useState(0);

    const handleVoteChange = (criterionId: string, value: any) => {
        setVotes(prevVotes => ({
            ...prevVotes,
            [criterionId]: value,
        }));
    };

    const handleNext = () => {
        if (currentStep < criteria.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleComplete = () => {
        console.log("Votação finalizada! Votos:", votes);
        onComplete(votes);
    };


    if (displayMode === 'one-per-page') {
        const currentCriterion = criteria[currentStep];
        const isLastStep = currentStep === criteria.length - 1;
        const hasVoted = votes[currentCriterion.id] !== undefined;

        return (
            <div className={styles.pageWrapper}>
                <div className={styles.pageHeaderGroup}>
                    <Body1 className={styles.pageSubheading}>Você está votando em:</Body1>
                    <header className={styles.topHeaderBar}>
                        <Subtitle2>{currentCriterion.title}</Subtitle2>
                    </header>
                </div>
                <div className={styles.cardContainer}>
                    <Card className={styles.mainCard}>
                        <CardHeader
                            className={styles.cardHeader}
                            image={<Button icon={<ChevronLeftRegular />} appearance="primary" shape="rounded" onClick={handlePrevious} disabled={currentStep === 0} className={styles.backButton} />}
                            header={<Subtitle2>{currentCriterion.title}</Subtitle2>}
                            action={<Caption1 className={styles.cardHeaderCounter}>Critério {currentStep + 1} de {criteria.length}</Caption1>}
                        />
                        <div className={styles.cardContentWrapper}>
                            <Body1Strong>{currentCriterion.description}</Body1Strong>
                            <CriterionInput criterion={currentCriterion} value={votes[currentCriterion.id]} onChange={(value) => handleVoteChange(currentCriterion.id, value)} />
                            <CardFooter className={styles.cardFooter}>
                                {isLastStep ? (<Button appearance="primary" size="large" onClick={handleComplete} disabled={!hasVoted}>Finalizar Votação</Button>) : (<Button appearance="primary" size="large" onClick={handleNext} disabled={!hasVoted}>Próximo Critério</Button>)}
                            </CardFooter>
                        </div>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.listWrapper}>
            <header className={styles.topHeaderBar}>
                <Subtitle1 as="h1">Formulário de Votação</Subtitle1>
            </header>

            {criteria.map((criterion, index) => (
                <Card key={criterion.id} className={styles.mainCard}>
                    <CardHeader
                        header={
                            <Subtitle1>
                                {criterion.title}
                            </Subtitle1>
                        }
                    />
                    <div className={styles.cardBody}>
                        <Body1Strong>{criterion.description}</Body1Strong>
                        <CriterionInput
                            criterion={criterion}
                            value={votes[criterion.id]}
                            onChange={(value) => handleVoteChange(criterion.id, value)}
                        />
                    </div>
                </Card>
            ))}

            <Button
                appearance="primary"
                size="large"
                onClick={handleComplete}
                className={styles.submitButton}
            >
                Finalizar Votação
            </Button>
        </div>
    );
}