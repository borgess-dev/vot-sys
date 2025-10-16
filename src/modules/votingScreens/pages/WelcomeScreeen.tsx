import { useState } from 'react';
import {
    Image,
    Title3,
    Body1,
    Input,
    Checkbox,
    Button,
    Label,
    Field,
} from '@fluentui/react-components';
import { cpf as cpfValidator } from 'cpf-cnpj-validator';
import group_logo from '../assets/group_logo.svg';
import { Screen } from '../../core/components/Screens/Screen';
import TermsOfUseDialog from '../shared/TermsOfUseDialog';
import { useWelcomeScreenStyles } from '../styles/pageCriteriaStyles'

interface WelcomeScreenProps {
    onSubmit: (data: {
        name: string; cpf: string; phone: string; termsAccepted: boolean
    }) => void;
}

const cpfMask = (value: string) => {
    if (!value) return "";
    return value
        .replace(/\D/g, '')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})/, '$1-$2')
        .substring(0, 14);
};

const phoneMask = (value: string) => {
    if (!value) return "";
    value = value.replace(/\D/g, '');
    value = value.replace(/^(\d{2})/, '($1) ');
    value = value.replace(/(\d{4,5})(\d{4})/, '$1-$2');
    return value.substring(0, 15);
};

export default function WelcomeScreen({ onSubmit }: WelcomeScreenProps) {
    const styles = useWelcomeScreenStyles();
    const [name, setName] = useState('');
    const [cpf, setCpf] = useState('');
    const [phone, setPhone] = useState('');
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [cpfError, setCpfError] = useState('');
    const [phoneError, setPhoneError] = useState('');

    const isButtonDisabled = !name || !cpf || !phone || !termsAccepted || !!cpfError;

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();

        if (phone.length > 0 && phone.length < 14) {
            setPhoneError('Telefone incompleto.');
            return;
        }

        if (!cpfValidator.isValid(cpf)) {
            setCpfError('CPF inválido.');
            return;
        }
        onSubmit({ name, cpf, phone, termsAccepted });
    };

    const handleCpfChange = (_: any, data: { value: string }) => {
        const maskedValue = cpfMask(data.value);
        setCpf(maskedValue);
        if (cpfError) {
            setCpfError('');
        }
    };

    const handleCpfBlur = () => {
        if (cpf.length > 0 && cpf.length < 14) {
            setCpfError('CPF incompleto.');
        }
        else if (cpf.length === 14 && !cpfValidator.isValid(cpf)) {
            setCpfError('CPF inválido.');
        }
        else {
            setCpfError('');
        }
    };

    const handlePhoneChange = (_: any, data: { value: string }) => {
        const maskedValue = phoneMask(data.value);
        setPhone(maskedValue);
        if (phoneError) {
            setPhoneError('');
        }
    };

    const handlePhoneBlur = () => {
        if (phone.length > 0 && phone.length < 14) {
            setPhoneError('Telefone incompleto.');
        } else {
            setPhoneError('');
        }
    };

    return (
        <Screen.ScreenContainer spacing="xl" paddingY="xl" paddingX='xs'>
            <Screen.ScreenSlot
                orientation="vertical"
                width="full"
                height="fit"
                spacing="lg"
                paddingX='none'
                paddingY='md'
            >
                <Image src={group_logo} alt="Boas-vindas" style={{ maxHeight: '180px' }} />

                <div className={styles.headerText}>
                    <Title3>Seja bem-vindo!</Title3>
                    <Body1>Para prosseguir para a votação adicione os seus dados abaixo.</Body1>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                        <Label htmlFor="name-input" required>Nome</Label>
                        <Input id="name-input" name="name" value={name} placeholder='Digite seu nome completo' onChange={(_, data) => setName(data.value)} />
                    </div>

                    <Field
                        label="CPF"
                        required
                        validationState={cpfError ? "error" : "none"}
                        validationMessage={cpfError}
                    >
                        <Input
                            id="cpf-input"
                            name="cpf"
                            value={cpf}
                            placeholder='Digite seu CPF'
                            onChange={handleCpfChange}
                            onBlur={handleCpfBlur}
                        />
                    </Field>

                    <Field
                        label="Telefone"
                        required
                        validationState={phoneError ? "error" : "none"}
                        validationMessage={phoneError}
                    >
                        <Input
                            id="phone-input"
                            name="phone"
                            type="tel"
                            value={phone}
                            placeholder='Digite seu telefone com DDD'
                            onChange={handlePhoneChange}
                            onBlur={handlePhoneBlur}
                        />
                    </Field>

                    <Checkbox
                        required
                        checked={termsAccepted}
                        onChange={(_, data) => setTermsAccepted(data.checked as boolean)}
                        label={
                            <>
                                Li e aceito os{" "}
                                <TermsOfUseDialog />
                            </>
                        }
                    />
                    <Button appearance="primary" size="large" type="submit" disabled={isButtonDisabled}>
                        Ir para a Votação!
                    </Button>
                </form>
            </Screen.ScreenSlot>
        </Screen.ScreenContainer>
    );
}