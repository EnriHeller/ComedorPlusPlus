import { TypographyProps } from "@mui/material";
import { Row } from "@tanstack/react-table";
import React from "react";

import { ModalType } from "@/utils/constants/mappings.ts";
import { IconName } from "@/utils/interfaces/components/icons.ts";
import type { IngredientsResponse, ProductsResponse, PromotionRes, TagResponse } from "@/utils/interfaces/services";
import { LoginRequest } from "@/utils/interfaces/services/auth";

export interface SearchBarProps {
  placeholder?: string;
  onSearch: (value: string) => void;
}

export type SnackType = "error" | "warning" | "success" | "info" | "";

export interface SnackbarProps {
  open: boolean;
  message: string;
  description?: string;
  type: string | string[];
  vertical?: "bottom" | "top";
  horizontal?: "center" | "left" | "right";
  onClose: () => void;
}

export interface SnackbarShortProps {
  open: boolean;
  message: string;
  description: string;
  type: SnackType;
}

export interface EmptyListProps {
  iconName: IconName;
  title: string;
  description?: string;
  customColor?: string;
}

export interface AuthFormField {
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
  options?: { label: string; value: string }[];
}

export interface AuthFormProps {
  title: string;
  fields: AuthFormField[];
  formData: Record<string, any>;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onInputFocus?: () => void;
  onSubmit: (e: React.FormEvent) => void;
  submitText: string;
  isLoading?: boolean;
  className?: string;
  showForgotPassword?: boolean;
  onFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fieldErrors?: Record<string, string>;
}

export interface AuthLogoProps {
  isVisible: boolean;
}

export interface AuthToggleSectionProps {
  title: string;
  buttonText: string;
  isButtonVisible: boolean;
  isLogoVisible: boolean;
  isTitleVisible: boolean;
  onToggle: () => void;
}

export interface ErrorMessageProps {
  message: string;
}

export interface PromoCarouselProps {
  promotions: PromotionRes[];
}

export interface CustomTextFieldProps {
  label: string;
  value: string;
  onChange: (open: string) => void;
  multiline: boolean;
  required: boolean;
  error?: boolean;
  helperText?: string;
}

export interface SelectedItem<T> {
  item: T | null;
  quantity: string;
}

export type SelectedIngredient = SelectedItem<IngredientsResponse>;
export type SelectedProduct = SelectedItem<ProductsResponse>;

export type Props = {
  onSubmit: (value: LoginRequest) => void;
  submitError: Error | null;
};

export interface ProtectedRouteProps {
  children: React.ReactNode;
  userRole: string;
  allowedRoles: string[];
  fallback?: React.ReactNode;
}

export interface IngredientModalProps {
  open: boolean;
  setOpenModal: (open: boolean) => void;
  mode: ModalType;
  id?: string;
  onSuccess?: () => void;
  showSnackbar: (msg: string, type: SnackType, desc: string) => void;
}

export interface IngredientsSelectorProps {
  selectedIngredients: SelectedIngredient[];
  setSelectedIngredients: (ingredients: SelectedIngredient[]) => void;
}

export interface GenericSelectorProps<T> {
  title: string;
  placeholder: string;
  selectedItems: SelectedItem<T>[];
  setSelectedItems: (items: SelectedItem<T>[]) => void;
  service: (token: string) => Promise<Response>;
}

export interface ProductsSelectorProps {
  selectedProducts: SelectedProduct[];
  setSelectedProducts: (products: SelectedProduct[]) => void;
}

export interface SelectableCellProps<T extends Record<string, any>> {
  row: Row<T>;
  valueKey: keyof T;
  options: { label: string; key: string }[];
  onSelect: (id: string, newValue: string) => void;
  getStyles?: (value: string) => { bg: string; border: string; hover: string; shadow: string };
  currentLabel?: string;
}

export interface SortDrawerProps {
  open: boolean;
  onClose: () => void;
  onSortChange: (sort: string) => void;
}

export interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
  categories: TagResponse[];
}

export interface DrawerTitleProps {
  onClose: () => void;
  title: string;
  variant?: TypographyProps["variant"];
}

export interface PromotionModalProps {
  setOpenModal: (open: boolean) => void;
  open: boolean;
  isCreate: boolean;
  showSnackbar: (msg: string, type: SnackType, desc: string) => void;
  onSuccess?: () => void;
}
