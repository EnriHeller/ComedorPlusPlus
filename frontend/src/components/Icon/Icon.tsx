import { SvgIcon, SvgIconProps } from '@mui/material';
import * as Icons from './icons';

export interface IconProps extends SvgIconProps {
    name: IconName;
    size: number;
    customColor?: string;
}
export type IconName = keyof typeof Icons;

export interface CustomIconProps extends SvgIconProps {
    customColor?: string;
}

export default function Icon({ name, size, customColor, ...props }: Readonly<IconProps>) {
    const SelectedIcon = Icons[name];
    return (
        <SvgIcon sx={{ color: customColor || undefined, fontSize: size }} {...props}>
            <SelectedIcon customColor={customColor} />
        </SvgIcon> );
}