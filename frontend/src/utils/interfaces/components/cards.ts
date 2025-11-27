import { UserRoleKey } from "@/utils/constants/UserRoles.ts";
import type { PromoProduct } from "@/utils/interfaces/services/product";

export interface Ingredient {
  id: number;
  name: string;
  quantity: string;
}

export interface DashboardCardProps {
  label: string;
  route: string;
  image: string;
  roles?: UserRoleKey[];
}

export interface Product {
  id: number;
  name: string;
  price: string;
  photo: string;
  type: string;
  promotions: PromoProduct[];
}

export interface ProductCardProps extends Product {
  itemType: string;
  setOpenModal: (open: boolean) => void;
  addProductToCart: (quantity: number, productId: string) => void;
  addComboToCart: (quantity: number, comboId: string) => void;
}

export interface ProductModalProps extends Product {
  setOpenModal: (open: boolean) => void;
  description: string;
  open: boolean;
  setSelectedProduct: (product: any) => void;
  productType: "PRODUCT" | "COMBO" | "PROMO";
}
