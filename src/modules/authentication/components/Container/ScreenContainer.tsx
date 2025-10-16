import type { AuthScreenContainerPropTypes } from "../../types/AuthenticationPropTypes";

export default function ScreenContainer({ children }: AuthScreenContainerPropTypes) {
  return (
    <main className="flex flex-1 justify-center items-center flex-col">
      {children}
    </main>
  );
}
