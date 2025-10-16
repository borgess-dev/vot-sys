import TallyDesktop from './TallyDesktop';
import TallyMobile from './TallyMobile';

export default function TallyLayout() {

  if (window.innerWidth <= 768) {
    return (
      <TallyMobile />
    );
  }

  return (
    <TallyDesktop />
  );
}
