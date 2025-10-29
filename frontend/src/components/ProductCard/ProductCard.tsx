import {Button, Card, CardContent, CardMedia, Stack, Typography} from "@mui/material";
import {ProductCardProps} from "@/utils/interfaces/components/productCard.ts";
import {shortName} from "@/utils/helpers/shortName.ts";
import Icon from "@/components/Icon/Icon.tsx";
import {useCart} from "@/context/cartContext.tsx";
import {useSnackbar} from "@/utils/helpers/snackbarHelper.ts";

const ProductCard = ({ id, name, price, photo, setOpenModal }: ProductCardProps) => {
    const { addItem } = useCart();
    const { showSnackbar } = useSnackbar();
    const shortenedName = shortName(name, 11);
    const string_id = String(id);
    const imageUrl = photo?.startsWith('data:')
        ? photo
        : photo
            ? `data:image/jpeg;base64,${photo}`
            : undefined;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();

        addItem({
            id: string_id,
            name,
            price: parseFloat(price),
            type: 'product',
        });

        showSnackbar(`${name} agregado al carrito`, "success");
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
                <CardMedia
                    component="img"
                    height="160"
                    image={imageUrl}
                    alt={name}
                />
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
                                onClick={handleAddToCart}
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
