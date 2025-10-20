export interface Product {
    id: string;
    name: string;
    price: string;
}

export interface ProductCardProps extends Product {
    setOpenModal: (open: boolean) => void;
}

export interface ProductModalProps extends ProductCardProps {
    description: string;
    open: boolean;
    setSelectedProduct: (product: any) => void;
}