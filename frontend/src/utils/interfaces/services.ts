export interface ProductsResponse {
  id: number;
  name: string;
  description: string;
  price: number;
  photo: string;
  type: string;
}

export interface ProductsReq {
  name: string;
  description: string;
  brandId?: number;
}

export interface IngredientsResponse {
  id: string;
  name: string;
  quantity: number | null;
}

export interface IngredientsReq {
  name: string;
  quantity: number | null;
}

export interface OrdersResponse {
  id: string;
  name: string;
  price: number | null;
}

export interface OrdersReq {
  name: string;
  status: string;
  price: number | null;
}

export interface UserData {
  name: string;
  surname: string;
  email: string;
  pfp: string;
  age: number;
  gender: string;
  address: string;
}

export interface ComboProductsResponse {
    comboId: number;
    productId: number;
    quantity: number;
    productName: string;
}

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