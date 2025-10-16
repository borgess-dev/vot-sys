import { Body1Strong, Button } from "@fluentui/react-components";
import { itemContainerVariants } from "../../../styles/votingRoundSlotVariants";
import type { ItemContainerPropTypes } from "../../../types/VotingRoundPropTypes";
import { MoreHorizontal20Filled } from "@fluentui/react-icons";
import { useButtonStyle } from "../../../styles/itemButtonStyles";

export default function Item({ colors }: ItemContainerPropTypes) {

  const buttonStyle = useButtonStyle();

  return (
    <div className={itemContainerVariants({colors: colors})}>
      <Body1Strong className="text-neutral-50 w-full">Sample</Body1Strong>

      <div className="flex flex-col w-fit gap-1 justify-center items-center">
        <Button appearance="transparent" className={buttonStyle.button} icon={<MoreHorizontal20Filled />} />
      </div>
    </div>
  );
}
