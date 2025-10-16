import { Image } from '@fluentui/react-components';

interface HeaderProps {
  logoUrl: string;
}

export default function Header({ logoUrl }: HeaderProps) {
  return (
    <header className="w-full py-2">
      <Image
        src={logoUrl}
        alt="Logomarca do Evento"
        style={{ height: '35px' }}
      />
    </header>
  );
}