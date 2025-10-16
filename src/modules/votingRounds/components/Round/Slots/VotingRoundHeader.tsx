import { Badge, Button, Caption1, Subtitle2 } from "@fluentui/react-components";
import { Clock16Regular, MoreHorizontal20Filled } from "@fluentui/react-icons";

export default function VotingRoundHeader() {
  return (
    <div className="flex flex-row justify-center items-center">
      <div className="flex flex-col gap-1 w-full">
        <div className="flex flex-row gap-2 justify-start items-center">
          <Subtitle2 className="text-neutral-800">Rodada 1</Subtitle2>
          <Badge color="success" appearance="tint">
            Encerrado
          </Badge>
        </div>

        <div className="flex flex-row gap-1">
          <Clock16Regular className="text-neutral-600" />
          <Caption1 className="text-neutral-600">
            12/04/2025 a 12/06/2025
          </Caption1>
        </div>
      </div>

      <div className="flex flex-row gap-2">
        <Button appearance="transparent" icon={<MoreHorizontal20Filled />} />
      </div>
    </div>
  );
}
