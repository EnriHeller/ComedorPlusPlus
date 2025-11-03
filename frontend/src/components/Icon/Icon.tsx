import { SvgIcon } from "@mui/material";

import { IconProps } from "@/utils/interfaces/components/icons.ts";

import * as Icons from "./icons";

export default function Icon({ name, size, customColor, ...props }: Readonly<IconProps>) {
  const SelectedIcon = Icons[name];
  return (
    <SvgIcon sx={{ color: customColor || undefined, fontSize: size }} {...props}>
      <SelectedIcon customColor={customColor} />
    </SvgIcon>
  );
}
