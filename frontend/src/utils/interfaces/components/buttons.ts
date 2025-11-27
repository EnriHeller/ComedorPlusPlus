import { CSSProperties } from "react";

import { SnackType } from "@/utils/interfaces/components/components.ts";
import { IconName } from "@/utils/interfaces/components/icons.ts";
import type { CartRes } from "@/utils/interfaces/services/cart";

export interface AsideButtonProps {
  iconName: string;
  label: string;
  route: string;
}

interface MyStyles extends CSSProperties {
  ":hover"?: CSSProperties;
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
  variant: "text" | "outlined" | "contained";
  text: string;
  fullWidth: boolean;
  type: "submit" | "button";
  startIconName?: IconName;
  endIconName?: IconName;
  size?: "large" | "small";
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
  totalItems: number;
}

export interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartRes | undefined;
  fetchCart: () => void;
  getToken: () => Promise<string>;
  showSnackbar: (msg: string, type: SnackType, desc: string) => void;
}
