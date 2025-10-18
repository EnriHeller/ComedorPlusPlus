import {CSSProperties} from "react";
import {IconName} from "@/components/Icon/Icon.tsx";


interface MyStyles extends CSSProperties {
    ':hover'?: CSSProperties;
}

export interface IconButtonProps {
    disabled?: boolean;
    iconColor?: string;
    iconName: IconName;
    iconSize?: number;
    width?: string;
    height?: string;
    styles?: MyStyles;
    onClick: (event?: any) => void;
}