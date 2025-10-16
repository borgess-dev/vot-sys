import type { LogoPropTypes } from '../../types/LogoPropTypes';
import fusionLogo from '../../assets/fusion_logo.svg';

export default function Logo({ width, height }: LogoPropTypes) {
  return <img src={fusionLogo} alt='Logo da Fusion Tech na cor azul.' width={width} height={height}/>;
}
