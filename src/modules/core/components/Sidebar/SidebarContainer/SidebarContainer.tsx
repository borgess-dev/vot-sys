import type { SidebarContainerPropTypes } from '../../../types/SidebarPropTypes';

export default function SidebarContainer({
  children,
}: SidebarContainerPropTypes) {
  return (
    <nav className="flex flex-row md:flex-col bg-gray-50 border-t md:border-r border-gray-300 w-full md:w-fit h-fit md:h-dvh">
      {children}
    </nav>
  );
}
