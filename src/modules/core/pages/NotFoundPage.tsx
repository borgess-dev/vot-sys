import { Subtitle2, Title1 } from '@fluentui/react-components';
import ghost from '../assets/ghost.svg';

export default function NotFoundPage() {
  return(
    <div className='flex flex-1 flex-col h-screen justify-center items-center bg-neutral-50'>
      <img src={ghost} alt='Ilustração de Fantasma' />
      <Title1 className='text-neutral-800'>404: Página Não Encontrada!</Title1>
      <Subtitle2 className='text-neutral-600'>A página que você buscou não existe. Tente novamente com outra URL!</Subtitle2>
    </div>

  )
}
