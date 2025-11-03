import { SvgIconProps } from "@mui/material";

import * as Icons from "@/components/Icon/icons";

export interface IconProps extends SvgIconProps {
  name: IconName;
  size: number;
  customColor?: string;
}
export type IconName = keyof typeof Icons;

export interface CustomIconProps extends SvgIconProps {
  customColor?: string;
}
