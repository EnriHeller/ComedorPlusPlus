export interface Ingredient {
    id: string;
    name: string;
    quantity: string;
}

export interface IngredientCardProps extends Ingredient {
    setOpenModal: (open: boolean) => void;
}

export interface IngredientModalProps extends IngredientCardProps {
    description: string;
    open: boolean;
    setSelectedIngredient: (ingredient: any) => void;
}