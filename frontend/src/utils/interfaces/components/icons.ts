import * as Icons from "@/components/Icon/icons";
import {SvgIconProps} from "@mui/material";

export interface IconProps extends SvgIconProps {
    name: IconName;
    size: number;
    customColor?: string;
}
export type IconName = keyof typeof Icons;

export interface CustomIconProps extends SvgIconProps {
    customColor?: string;
}