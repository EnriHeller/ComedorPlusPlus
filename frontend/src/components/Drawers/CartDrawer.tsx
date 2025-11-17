import { Box, Button, Divider, Drawer, Stack, Typography } from "@mui/material";
import { useLocation } from "wouter";

import { DrawerTitle } from "@/components/Drawers/Utils.tsx";
import { CartDrawerProps } from "@/utils/interfaces/components/buttons.ts";
import {cartService} from "@/services/CartService.ts";
import {removeItem, updateQuantity} from "@/utils/helpers/cartHelpers.ts";
import {CartItem} from "@/components/Drawers/CartItem.tsx";

export const CartDrawer = ({ open, onClose, cart, fetchCart, getToken, showSnackbar }: CartDrawerProps) => {
    const [, setPath] = useLocation();

    const clearCart = async () => {
        try {
            const token = await getToken();
            await cartService.clearCart(token, cart?.id || "");
        } catch {
            showSnackbar("No se pudo vaciar el carrito", "error", "Por favor, intente denuevo más tarde")
        }
    }

    const removeCombo = (comboId: string) =>
        removeItem(cartService.deleteCombo.bind(cartService), comboId, "Error al eliminar el combo", getToken, showSnackbar, fetchCart, cart?.id || "", "comboId");

    const removeProduct = (productId: string) =>
        removeItem(cartService.deleteProduct.bind(cartService), productId, "Error al eliminar el producto", getToken, showSnackbar, fetchCart, cart?.id || "", "productId");

    const updateQuantityCombo = (comboId: string, quantity: number) =>
        updateQuantity(cartService.updateCombo.bind(cartService), "comboId", comboId, quantity, cart?.id || "", "Error al actualizar la cantidad del combo", getToken, showSnackbar, fetchCart);

    const updateQuantityProduct = (productId: string, quantity: number) =>
        updateQuantity(cartService.updateProduct.bind(cartService), "productId", productId, quantity, cart?.id || "", "Error al actualizar la cantidad del producto", getToken, showSnackbar, fetchCart);

    const isEmpty = cart?.products && cart?.products.length === 0 && cart?.combos && cart?.combos.length === 0;
    const hasItems = !isEmpty;

    const sxButton = {
        background: "var(--gradient-primary)",
        py: 1.5,
        borderRadius: "25px",
        fontFamily: "var(--font-family)",
    };

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {backgroundColor: "var(--color-cream)"},
            }}
        >
            <Stack sx={{width: 350, height: "100%", padding: 2}}>
                <DrawerTitle onClose={onClose} title="Carrito"/>
                <Divider/>

                <Stack sx={{flex: 1, overflowY: "auto", mt: 2}} spacing={2}>
                    {isEmpty || cart === undefined ? (
                        <Box sx={{textAlign: "center", mt: 4}}>
                            <Typography color="text.secondary">Tu carrito está vacío</Typography>
                        </Box>
                    ) : (
                        <>
                            {cart?.products && cart?.products.map((item) => (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                    remove={removeProduct}
                                    updateQuantity={updateQuantityProduct}
                                />
                            ))}
                            {cart?.combos && cart?.combos.map((item) => (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                    remove={removeCombo}
                                    updateQuantity={updateQuantityCombo}
                                />
                            ))}
                        </>
                    )}
                </Stack>

                {hasItems && (
                    <>
                        <Divider sx={{my: 2}}/>

                        <Stack spacing={2}>
                            <Stack direction="row" justifyContent="space-between">
                                <Typography variant="h6" fontWeight={600}>
                                    Total:
                                </Typography>
                                <Typography variant="h6" fontWeight={600}>
                                    ${cart?.totalPrice}
                                </Typography>
                            </Stack>

                            <Button variant="contained" fullWidth sx={sxButton} onClick={() => setPath("/order")}>
                                Realizar Pedido
                            </Button>

                            <Button variant="contained" sx={sxButton} onClick={clearCart}>
                                Vaciar Carrito
                            </Button>
                        </Stack>
                    </>
                )}
            </Stack>
        </Drawer>
    );
}


