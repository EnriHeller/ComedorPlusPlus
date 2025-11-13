import { Badge, IconButton } from "@mui/material";

import Icon from "@/components/Icon/Icon.tsx";
import { useCart } from "@/context/cartContext.tsx";
import { CartButtonProps } from "@/utils/interfaces/components/buttons.ts";

export const CartButton = ({ onClick }: CartButtonProps) => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <IconButton
      onClick={onClick}
      sx={{
        color: "var(--color-cream)",
        width: 44,
        height: 44,
        padding: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Badge badgeContent={totalItems} color="error">
        <Icon name="ShoppingCart" size={24}></Icon>
      </Badge>
    </IconButton>
  );
};
