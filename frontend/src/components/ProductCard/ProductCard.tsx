import { Button, Card, CardContent, CardMedia, Stack, Typography } from "@mui/material";

import Icon from "@/components/Icon/Icon.tsx";
import defaultImage from "@/media/pictures/default.jpg";
import { shortName } from "@/utils/helpers/shortName.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { ProductCardProps } from "@/utils/interfaces/components/cards.ts";

const ProductCard = ({
  id,
  name,
  price,
  photo,
  setOpenModal,
  promotions,
  itemType,
  addProductToCart,
  addComboToCart,
}: ProductCardProps) => {
  const { showSnackbar } = useSnackbar();
  const shortenedName = shortName(name, 11);
  const string_id = String(id);
  const imageUrl = photo?.startsWith("data:") ? photo : photo ? `data:image/jpeg;base64,${photo}` : defaultImage;
  const activePromos = promotions.filter((promo) => !promo.isExpired)[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (itemType === "PRODUCT") {
        addProductToCart(1, string_id);
      } else {
        addComboToCart(1, string_id);
      }
      showSnackbar(`${name} agregado al carrito`, "success");
    } catch (error) {
      showSnackbar(`Error al agregar ${name} al carrito`, "error");
    }
  };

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
        <CardMedia component="img" height="160" image={imageUrl} alt={name} />
        <CardContent>
          <Stack display="flex" flexDirection="row" justifyContent="space-between">
            <Stack>
              <Typography variant="h6" fontWeight={600} fontFamily={"var(--font-family)"}>
                {shortenedName}
              </Typography>
              <Typography variant="body1" color="var(--color-neutral)" fontFamily={"var(--font-family)"}>
                ${price}
              </Typography>
              {activePromos && (
                <Typography
                  variant="body1"
                  fontWeight={500}
                  color="var(--color-secondary)"
                  fontFamily={"var(--font-family)"}
                >
                  {activePromos.name}
                </Typography>
              )}
            </Stack>
            <Stack justifyContent={"center"} alignContent={"center"}>
              <Button onClick={handleAddToCart} sx={{ minWidth: "2.5rem", maxHeight: "2.5rem" }}>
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
