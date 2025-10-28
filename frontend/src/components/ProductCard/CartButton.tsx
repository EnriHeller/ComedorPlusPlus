import {Badge, IconButton} from "@mui/material";
import Icon from "@/components/Icon/Icon.tsx";
import {useCart} from "@/context/cartContext.tsx";
import { Drawer, Stack, Typography, Button, Divider, Box } from "@mui/material";
import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import {CartButtonProps, CartDrawerProps} from "@/utils/interfaces/components/IconButtonProps.ts";
import {useLocation} from "wouter";

export const CartButton = ({ onClick }: CartButtonProps) => {
    const { getTotalItems } = useCart();
    const totalItems = getTotalItems();

    return (
        <IconButton
            onClick={onClick}
            sx={{
                color: "white",
                width: 44,
                height: 44,
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            <Badge badgeContent={totalItems} color="error">
                <Icon name='ShoppingCart' size={24}></Icon>
            </Badge>
        </IconButton>
    );
};

export const CartDrawer = ({ open, onClose }: CartDrawerProps) => {
    const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
    const [, setPath] = useLocation();

    return (
        <Drawer anchor="right" open={open} onClose={onClose}>
            <Stack sx={{ width: 350, height: "100%", padding: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h5" fontWeight={600}>
                        Carrito
                    </Typography>
                    <CustomIconButton iconName='X' onClick={onClose} iconColor='var(--color-cream)'/>
                </Stack>

                <Divider />

                <Stack sx={{ flex: 1, overflowY: "auto", mt: 2 }} spacing={2}>
                    {items.length === 0 ? (
                        <Box sx={{ textAlign: "center", mt: 4 }}>
                            <Typography color="text.secondary">Tu carrito está vacío</Typography>
                        </Box>
                    ) : (
                        items.map((item) => (
                            <Stack key={item.id} spacing={1} sx={{ pb: 2, borderBottom: "1px solid #eee", padding: '0.5rem'}}>
                                <Stack direction="row" justifyContent="space-between" alignItems="start">
                                    <Typography fontWeight={500}>{item.name}</Typography>
                                    <CustomIconButton
                                        iconName='Trash'
                                        iconColor="#ef4444"
                                        iconSize={14}
                                        onClick={() => removeItem(item.id)}
                                        styles={{
                                            background: 'transparent !important',
                                            padding: '8px !important',
                                            borderRadius: '15px !important',
                                            transition: 'all 0.2s ease !important',
                                            border: '1px solid transparent !important',
                                            cursor: 'pointer !important',
                                            display: 'inline-flex !important',
                                            alignItems: 'center !important',
                                            justifyContent: 'center !important',

                                            ':hover': {
                                                background: 'rgba(239, 68, 68, 0.1) !important',
                                                border: '1px solid rgba(239, 68, 68, 0.2) !important',
                                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1) !important',
                                            },
                                        }}
                                    />
                                </Stack>

                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Typography variant="body2" color="text.secondary">
                                        ${item.price.toFixed(2)}
                                    </Typography>

                                    <Stack direction="row" alignItems="center" spacing={1}>
                                        <CustomIconButton
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            iconName='Minus'
                                            iconSize={14}
                                            styles={{
                                                background: 'transparent !important',
                                                padding: '4px !important',
                                                borderRadius: '15px !important',
                                                transition: 'all 0.2s ease !important',
                                                cursor: 'pointer !important',
                                                display: 'inline-flex !important',
                                                alignItems: 'center !important',
                                                justifyContent: 'center !important',

                                                ':hover': {
                                                    background: 'linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%) !important',
                                                    border: '1px solid #9ca3af !important',
                                                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1) !important',
                                                },

                                            }}
                                        />

                                        <Typography
                                            sx={{
                                                fontWeight: 600,
                                                fontSize: '16px',
                                                minWidth: '32px',
                                                textAlign: 'center',
                                                color: '#1f2937',
                                                userSelect: 'none',
                                            }}
                                        >
                                            {item.quantity}
                                        </Typography>

                                        <CustomIconButton
                                            iconName='Plus'
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            iconSize={14}
                                            styles={{
                                                background: 'transparent !important',
                                                padding: '4px !important',
                                                borderRadius: '15px !important',
                                                transition: 'all 0.2s ease !important',
                                                cursor: 'pointer !important',
                                                display: 'inline-flex !important',
                                                alignItems: 'center !important',
                                                justifyContent: 'center !important',

                                                ':hover': {
                                                    background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(34, 197, 94, 0.25) 100%) !important',
                                                    border: '1px solid #22c55e !important',
                                                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1) !important',
                                                },
                                            }}
                                        />
                                    </Stack>
                                </Stack>

                                <Typography variant="body2" fontWeight={600} textAlign="right">
                                    Subtotal: ${(item.price * item.quantity).toFixed(2)}
                                </Typography>
                            </Stack>
                        ))
                    )}
                </Stack>

                {items.length > 0 && (
                    <>
                        <Divider sx={{ my: 2 }} />

                        <Stack spacing={2}>
                            <Stack direction="row" justifyContent="space-between">
                                <Typography variant="h6" fontWeight={600}>
                                    Total:
                                </Typography>
                                <Typography variant="h6" fontWeight={600}>
                                    ${getTotalPrice().toFixed(2)}
                                </Typography>
                            </Stack>

                            <Button
                                variant="contained"
                                fullWidth
                                sx={{
                                    background: "var(--gradient-primary)",
                                    py: 1.5,
                                    borderRadius: '25px',
                                    fontFamily: 'var(--font-family)'
                                }}
                                onClick={() => {
                                    setPath('/order')
                                }}
                            >
                                Realizar Pedido
                            </Button>

                            <Button
                                variant="contained"
                                onClick={clearCart}
                                sx={{
                                    background: "var(--gradient-primary)",
                                    py: 1.5,
                                    borderRadius: '25px',
                                    fontFamily: 'var(--font-family)',
                                }}
                            >
                                Vaciar Carrito
                            </Button>
                        </Stack>
                    </>
                )}
            </Stack>
        </Drawer>
    );
};