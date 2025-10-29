export interface Product {
    id: number;
    name: string;
    price: string;
    photo: string;
}

export interface ProductCardProps extends Product {
    setOpenModal: (open: boolean) => void;
}

export interface ProductModalProps extends ProductCardProps {
    description: string;
    open: boolean;
    setSelectedProduct: (product: any) => void;
}