import { ExpType, ItemType, PromoType } from "@/utils/constants/mappings.ts";

// ============================================
// AUTH INTERFACES
// ============================================

export interface AuthFormData {
  email: string;
  password: string;

  repeatPassword?: string;
  nombre?: string;
  apellido?: string;
  edad?: string;
  genero?: string;
  domicilio?: string;
  foto?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  surname: string;
  email: string;
  password: string;
  age?: number | null;
  gender?: string | null;
  address?: string | null;
  photo?: string | null;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponseWithRole extends AuthResponse {
  role: string;
  id: number;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface SignupResponse {
  success: boolean;
  message: string;
}

// ============================================
// PRODUCT INTERFACES
// ============================================

export interface ProductsResponse {
  id: number;
  name: string;
  description: string;
  price: number;
  photo: string;
  type: string;
  photoUrl?: string;
  itemType: string;
  promotions: PromoProduct[];
}

export interface PromoProduct {
  name: string;
  isExpired: boolean;
}

export interface ProductsReq {
  name: string;
  description: string;
  brandId?: number;
}

// ============================================
// INGREDIENT INTERFACES
// ============================================

export interface IngredientsResponse {
  id: string;
  name: string;
  quantity: number | null;
}

export interface IngredientsReq {
  name: string;
  quantity: number | null;
}

// ============================================
// ORDER INTERFACES
// ============================================

export interface OrdersResponse {
  id: string;
  name: string;
  price: number | null;
  status: "PENDING" | "PROCESSING" | "READY" | "COMPLETED" | "CANCELED";
  userId: number;
}

export interface OrderCreateRequest {
  name: string;
  price: number;
  userId: number;
}

export interface OrdersCreate {
  name: string;
  price: number | null;
}

export interface OrdersReq {
  name: string;
  price: number;
  notes?: string;
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number;
  }[];
}

// ============================================
// USER INTERFACES
// ============================================

export interface UserData {
  username?: string;
  surname?: string;
  email?: string;
  photo?: string;
  age?: number;
  gender?: string;
  address?: string;
}

export interface UsersResponse {
  id: string;
  username: string;
  surname: string;
  role: string;
}

// ============================================
// COMBO INTERFACES
// ============================================

export interface ComboProductsResponse {
  comboId: number;
  productId: number;
  quantity: number;
  productName: string;
}

export interface ProductIngredientResponse {
  productId: number;
  ingredientId: number;
  quantity: number;
  ingredientName: string;
}

// ============================================
// CART INTERFACES
// ============================================

export interface CartProductItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface CartComboItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface Cart {
  id: number;
  totalPrice: number;
  products: CartProductItem[];
  combos: CartComboItem[];
}

export interface CartCreateReq {
  userId: number;
}

export interface CartProductItemCreateReq {
  cartId: number;
  productId: number;
  quantity: number;
}

export interface CartComboItemCreateReq {
  cartId: number;
  comboId: number;
  quantity: number;
}

// ============================================
// TAG INTERFACES
// ============================================

export interface TagResponse {
  id: string;
  name: string;
}

// ============================================
// PROMOTION INTERFACES
// ============================================

export interface PromotionReq {
  name: string;
  photo: File;
  photoUrl: string;
  description: string;
  params: string;
  type: PromoType;
  expirationType: ExpType;
  expirationValue: string;
  items: {
    itemId: string;
    itemType: ItemType;
  }[];
}

export interface PromotionRes {
  id: string;
  name: string;
  description: string;
  type: PromoType;
  photo: string;
  photoUrl: string;
  isExpired: boolean;
}

export interface CartItem {
  quantity: number;
  cartId: string;
}

export interface CartProduct extends CartItem {
  productId: string;
}

export interface CartCombo extends CartItem {
  comboId: string;
}

export interface CartItemRes {
  id: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
  productId: string;
  comboId: string;
}

export interface CartRes {
  id: string;
  totalPrice: number;
  products: CartItemRes[];
  combos: CartItemRes[];
}

export interface OrderProductCreate {
  quantity: number;
  productId: string;
}

export interface OrderComboCreate {
  quantity: number;
  comboId: string;
}

export interface OrderItem {
  itemId: string;
  quantity: number;
  name: string;
}
