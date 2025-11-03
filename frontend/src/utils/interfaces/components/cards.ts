import {UserRoleKey} from "@/utils/constants/UserRoles.ts";

export interface Ingredient {
  id: number;
  name: string;
  quantity: string;
}

export interface DashboardCardProps {
    label: string,
    route: string,
    image: string;
    roles?: UserRoleKey[],
}

export interface Product {
    id: number;
    name: string;
    price: string;
    photo: string;
    type: string;
}

export interface ProductCardProps extends Product {
    setOpenModal: (open: boolean) => void;
}

export interface ProductModalProps extends ProductCardProps {
    description: string;
    open: boolean;
    setSelectedProduct: (product: any) => void;
    productType: 'product' | 'combo' | 'promo'
}
