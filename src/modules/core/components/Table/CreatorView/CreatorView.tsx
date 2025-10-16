import { Avatar, Body1, Caption1 } from "@fluentui/react-components";
import type { CreatorViewPropTypes } from "../../../types/CoreComponetsPropTypes";
import { formatAvatarInitials } from "../../../utils/formats";

export default function CreatorView({ name, createdAt }: CreatorViewPropTypes) {
  return (
    <div className="flex flex-row gap-2 justify-start items-center">
      <div>
        <Avatar initials={formatAvatarInitials(name)} />
      </div>
      <div className="flex flex-col">
        <Body1>{name}</Body1>
        <Caption1>{createdAt}</Caption1>
      </div>
    </div>
  )
}
