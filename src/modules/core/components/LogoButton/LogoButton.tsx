import { Button } from "@fluentui/react-components";
import Logo from "../Logo/Logo";

export default function LogoButton() {
  return (
    <Button
      appearance="transparent"
      size="large"
      icon={<Logo width={32} height={32} />}/>
  )
}
