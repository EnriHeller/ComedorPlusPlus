export interface ProductCardProps {
    id: string;
    name: string;
    price: string;
    setOpenModal: (open: boolean) => void;
}

export interface ProductModalProps extends ProductCardProps{
    description: string;
    open: boolean;
    setSelectedProduct: (product: any) => void;
}