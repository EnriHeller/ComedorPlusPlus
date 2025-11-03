import React from "react";
import {IconName} from "@/utils/interfaces/components/icons.ts";
import {IngredientsResponse, ProductsResponse} from "@/utils/interfaces/services.ts";
import {LoginRequest} from "@/models/Login.ts";

export interface SearchBarProps {
    placeholder?: string;
    onSearch: (value: string) => void;
}

export type SnackType = 'error' | 'warning' | 'success' | 'info' | '';

export interface SnackbarProps {
    open: boolean;
    message: string;
    description?: string;
    type: string | string[];
    vertical?: 'bottom' | 'top';
    horizontal?: 'center' | 'left' | 'right';
    onClose: () => void;
}

export interface SnackbarShortProps {
    open: boolean;
    message: string;
    description: string;
    type: SnackType;
}

export interface EmptyListProps {
    iconName: IconName,
    title: string,
    description?: string,
    customColor?: string,
}

export interface AuthFormField {
    name: string;
    type: string;
    placeholder: string;
    required?: boolean;
}

export interface AuthFormProps {
    title: string;
    fields: AuthFormField[];
    formData: Record<string, any>;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSubmit: (e: React.FormEvent) => void;
    submitText: string;
    isLoading?: boolean;
    className?: string;
    showForgotPassword?: boolean;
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

export interface PromotionsData {
    imageUrl: string;
    description: string;
    title: string;
}

export interface PromoCarouselProps {
    promotions: PromotionsData[];
}

export interface CustomTextFieldProps {
    label: string,
    value: string,
    onChange: (open: string) => void;
    multiline: boolean;
    required: boolean;
}

export interface SelectedIngredient {
    ingredient: IngredientsResponse | null;
    quantity: string;
}

export interface IngredientsSelectorProps {
    selectedIngredients: SelectedIngredient[];
    setSelectedIngredients: (ingredients: SelectedIngredient[]) => void;
}

export type Props = {
    onSubmit: (value: LoginRequest) => void;
    submitError: Error | null;
};

export interface SelectedProduct {
    product: ProductsResponse | null;
    quantity: string;
}

export interface ProductsSelectorProps {
    selectedProducts: SelectedProduct[];
    setSelectedProducts: (products: SelectedProduct[]) => void;
}

export interface ProtectedRouteProps {
    children: React.ReactNode;
    userRole: string;
    allowedRoles: string[];
    fallback?: React.ReactNode;
}