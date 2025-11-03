import {CSSProperties} from "react";
import {IconName} from "@/utils/interfaces/components/icons.ts";

export interface AsideButtonProps {
    iconName: string,
    label: string,
    route: string
}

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

export interface ButtonsBaseProps {
    variant: 'text' | 'outlined' | 'contained';
    text: string;
    fullWidth: boolean;
    type: 'submit' | 'button';
    startIconName?: IconName;
    endIconName?: IconName;
    size?: 'large' | 'small';
    color?: string;
    fontSize?: string;
    letterSpacing?: string;
    customStyles?: MyStyles;
    disabled?: boolean;
    isLoading?: boolean;
    outlined?: boolean;
    fontWeight?: number;
    iconSize?: number;
    iconColor?: string;
    onClick?: () => void;
}

export interface CartButtonProps {
    onClick: () => void;
}

export interface CartDrawerProps {
    open: boolean;
    onClose: () => void;
}