/**
 * Interfaces para servicios de carrito de compras
 */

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
