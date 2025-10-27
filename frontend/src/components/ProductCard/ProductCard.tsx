import { Button, Card, CardContent, CardMedia, Stack, Typography } from "@mui/material";

import { images } from "@/utils/constants/products.ts";
import { ProductCardProps } from "@/utils/interfaces/components/productCard.ts";

import Icon from "../Icon/Icon";
import {shortName} from "@/utils/helpers/shortName.ts";

const ProductCard = ({ id, name, price, setOpenModal }: ProductCardProps) => {
    const shortenedName = shortName(name, 11);
    return (
    <Stack
      onClick={() => {
        setOpenModal(true);
      }}
    >
      <Card
        sx={{
          width: 240,
          borderRadius: 2,
          boxShadow: 3,
          cursor: "pointer",
          transition: "0.2s ease",
          "&:hover": { boxShadow: 6 },
        }}
      >
        <CardMedia component="img" height="160" image={images[id]} alt={name} />
        <CardContent>
          <Stack display="flex" flexDirection="row" justifyContent="space-between">
            <Stack>
              <Typography variant="h6" fontWeight={600} fontFamily={"var(--font-family)"}>
                {shortenedName}
              </Typography>
              <Typography variant="body1" color="var(--color-neutral)" fontFamily={"var(--font-family)"}>
                ${price}
              </Typography>
            </Stack>
            <Stack justifyContent={"center"} alignContent={"center"}>
              <Button
                onClick={(e) => {
                  e.stopPropagation(); // <-- evita abrir el modal
                  console.log("Agregar al carrito");
                }}
                sx={{ minWidth: "2.5rem", maxHeight: "2.5rem" }}
              >
                <Icon customColor="var(--color-cream)" name="ShoppingCart" size={24} />
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default ProductCard;
