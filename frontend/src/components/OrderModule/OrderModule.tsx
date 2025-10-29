import {useCart} from "@/context/cartContext.tsx";
import {useLocation} from "wouter";
import {useAccessTokenGetter, useHandleResponse} from "@/services/TokenContext.tsx";
import {useSnackbar} from "@/utils/helpers/snackbarHelper.ts";
import {useState} from "react";
import {ordersService} from "@/services/OrderService.ts";
import {
    Alert,
    Box,
    Button, Divider,
    FormControl,
    FormControlLabel,
    FormLabel,
    Paper, Radio,
    RadioGroup,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import {OrdersResponse} from "@/utils/interfaces/services.ts";

export const OrderModule = () => {
    const { items, getTotalPrice, clearCart } = useCart();
    const [, setPath] = useLocation();
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();
    const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
    const [paymentMethod, setPaymentMethod] = useState('efectivo');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);
    const [cardNumber, setCardNumber] = useState('');
    const [cardName, setCardName] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCvv, setCardCvv] = useState('');

    const totalPrice = getTotalPrice();

    const handleSubmitOrder = async () => {

        if (items.length === 0) {
            showSnackbar('Carrito vacío', 'error', 'Agregue productos antes de realizar el pedido');
            return;
        }

        try {
            setLoading(true);
            const token = await getToken();

            const orderData = {
                name: "order_id",
                price: totalPrice,
                items: items.map(item => ({
                    id: item.id,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                paymentMethod,
                notes
            };

            const response = await ordersService.createOrder(token, orderData as any);
            await handleResponse(response, (json) => json as OrdersResponse[])
            showSnackbar('¡Pedido realizado!', 'success', 'Tu pedido fue enviado correctamente');
            clearCart();
        } catch (error) {
            showSnackbar('Error al procesar', 'error', 'No se pudo realizar el pedido. Intente nuevamente');
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <Stack
                sx={{
                    width: '100%',
                    height: '100%',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: { xs: 2, sm: 3 }
                }}
            >
                <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h5" fontWeight={600} mb={2}>
                        Tu carrito está vacío
                    </Typography>
                    <Typography color="text.secondary" mb={3}>
                        Agrega productos para realizar un pedido
                    </Typography>
                    <Button
                        variant="contained"
                        onClick={() => setPath('/menu')}
                        sx={{
                            background: 'var(--gradient-primary)',
                            borderRadius: '25px',
                            padding: '12px 32px',
                            fontFamily: 'var(--font-family)'
                        }}
                    >
                        Ver Menú
                    </Button>
                </Box>
            </Stack>
        );
    }

    return (
        <Stack
            sx={{
                width: '100%',
                height: '100%',
                overflowY: 'auto',
                padding: { xs: 2, sm: 3, md: 4 }
            }}
        >
            <CustomSnackbar
                description={snackBarProps.description}
                horizontal="center"
                message={snackBarProps.message}
                open={snackBarProps.open}
                type={snackBarProps.type}
                vertical="top"
                onClose={closeSnackbar}
            />
            <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={3}
                sx={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}
            >
                <Stack flex={1} spacing={3}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="h4" fontWeight={700}>
                            Finalizar Pedido
                        </Typography>
                        <CustomIconButton
                            iconName="ArrowLeft"
                            onClick={() => setPath('/menu')}
                            iconSize={20}
                            styles={{
                                background: 'transparent !important',
                                padding: '8px !important',
                                borderRadius: '12px !important',
                                transition: 'all 0.2s ease !important',
                                border: '1px solid #e5e7eb !important',
                                ':hover': {
                                    background: '#f3f4f6 !important',
                                    transform: 'translateX(-4px) !important',
                                }
                            }}
                        />
                    </Stack>

                    <Paper elevation={0} sx={{ padding: { xs: 2, sm: 3 }, borderRadius: '16px', border: '1px solid #e5e7eb' }}>
                        <FormControl component="fieldset" fullWidth>
                            <FormLabel
                                component="legend"
                                sx={{ fontWeight: 600, fontSize: '1.1rem', mb: 2, color: '#1f2937' }}
                            >
                                Método de Pago
                            </FormLabel>
                            <RadioGroup
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            >
                                <FormControlLabel
                                    value="efectivo"
                                    control={<Radio />}
                                    label="Efectivo"
                                    sx={{
                                        padding: '12px',
                                        borderRadius: '12px',
                                        border: paymentMethod === 'efectivo' ? '2px solid var(--color-primary)' : '1px solid #e5e7eb',
                                        mb: 1,
                                        background: paymentMethod === 'efectivo' ? '#f3f4f6' : 'transparent',
                                        transition: 'all 0.2s ease'
                                    }}
                                />
                                <FormControlLabel
                                    value="billetera"
                                    control={<Radio />}
                                    label="Billetera Virtual"
                                    sx={{
                                        padding: '12px',
                                        borderRadius: '12px',
                                        border: paymentMethod === 'billetera' ? '2px solid var(--color-primary)' : '1px solid #e5e7eb',
                                        mb: 1,
                                        background: paymentMethod === 'billetera' ? '#f3f4f6' : 'transparent',
                                        transition: 'all 0.2s ease'
                                    }}
                                />
                                <FormControlLabel
                                    value="tarjeta"
                                    control={<Radio />}
                                    label="Tarjeta de Crédito/Débito"
                                    sx={{
                                        padding: '12px',
                                        borderRadius: '12px',
                                        border: paymentMethod === 'tarjeta' ? '2px solid var(--color-primary)' : '1px solid #e5e7eb',
                                        mb: 1,
                                        background: paymentMethod === 'tarjeta' ? '#f3f4f6' : 'transparent',
                                        transition: 'all 0.2s ease'
                                    }}
                                />
                            </RadioGroup>
                        </FormControl>

                        {/* Formulario de Tarjeta */}
                        {paymentMethod === 'tarjeta' && (
                            <Box
                                sx={{
                                    mt: 3,
                                    animation: 'slideDown 0.3s ease',
                                    '@keyframes slideDown': {
                                        from: { opacity: 0, transform: 'translateY(-10px)' },
                                        to: { opacity: 1, transform: 'translateY(0)' }
                                    }
                                }}
                            >
                                <Divider sx={{ mb: 2 }} />
                                <Typography variant="subtitle2" fontWeight={600} mb={2} color="text.secondary">
                                    Datos de la Tarjeta
                                </Typography>
                                <Stack spacing={2}>
                                    <TextField
                                        fullWidth
                                        label="Número de Tarjeta"
                                        placeholder="1234 5678 9012 3456"
                                        value={cardNumber}
                                        onChange={(e) => {
                                            const value = e.target.value.replace(/\s/g, '');
                                            if (value.length <= 16 && /^\d*$/.test(value)) {
                                                setCardNumber(value.replace(/(\d{4})/g, '$1 ').trim());
                                            }
                                        }}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: '12px',
                                                fontFamily: 'var(--font-family)'
                                            }
                                        }}
                                    />
                                    <TextField
                                        fullWidth
                                        label="Nombre del Titular"
                                        placeholder="JUAN PEREZ"
                                        value={cardName}
                                        onChange={(e) => setCardName(e.target.value.toUpperCase())}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: '12px',
                                                fontFamily: 'var(--font-family)'
                                            }
                                        }}
                                    />
                                    <Stack direction="row" spacing={2}>
                                        <TextField
                                            fullWidth
                                            label="Vencimiento"
                                            placeholder="MM/AA"
                                            value={cardExpiry}
                                            onChange={(e) => {
                                                const value = e.target.value.replace(/\D/g, '');
                                                if (value.length <= 4) {
                                                    const formatted = value.length >= 2
                                                        ? `${value.slice(0, 2)}/${value.slice(2)}`
                                                        : value;
                                                    setCardExpiry(formatted);
                                                }
                                            }}
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    borderRadius: '12px',
                                                    fontFamily: 'var(--font-family)'
                                                }
                                            }}
                                        />
                                        <TextField
                                            fullWidth
                                            label="CVV"
                                            placeholder="123"
                                            type="password"
                                            value={cardCvv}
                                            onChange={(e) => {
                                                const value = e.target.value.replace(/\D/g, '');
                                                if (value.length <= 4) {
                                                    setCardCvv(value);
                                                }
                                            }}
                                            sx={{
                                                '& .MuiOutlinedInput-root': {
                                                    borderRadius: '12px',
                                                    fontFamily: 'var(--font-family)'
                                                }
                                            }}
                                        />
                                    </Stack>
                                </Stack>
                            </Box>
                        )}

                        {/* QR de Billetera Virtual */}
                        {paymentMethod === 'billetera' && (
                            <Box
                                sx={{
                                    mt: 3,
                                    textAlign: 'center',
                                    animation: 'slideDown 0.3s ease',
                                    '@keyframes slideDown': {
                                        from: { opacity: 0, transform: 'translateY(-10px)' },
                                        to: { opacity: 1, transform: 'translateY(0)' }
                                    }
                                }}
                            >
                                <Divider sx={{ mb: 2 }} />
                                <Typography variant="subtitle2" fontWeight={600} mb={2} color="text.secondary">
                                    Escaneá el código QR
                                </Typography>
                                <Box
                                    sx={{
                                        display: 'inline-block',
                                        padding: '20px',
                                        background: 'white',
                                        borderRadius: '16px',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    <img
                                        src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://mercadopago.com/pago/ejemplo"
                                        alt="QR de pago"
                                        style={{
                                            width: '200px',
                                            height: '200px',
                                            display: 'block'
                                        }}
                                    />
                                </Box>
                                <Stack spacing={1} mt={2} sx={{ background: '#f9fafb', padding: '12px', borderRadius: '12px' }}>
                                    <Typography variant="body2" fontWeight={600}>
                                        Alias: restaurant.pedidos
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        CVU: 0000003100012345678901
                                    </Typography>
                                </Stack>
                            </Box>
                        )}
                    </Paper>

                    <Paper elevation={0} sx={{ padding: { xs: 2, sm: 3 }, borderRadius: '16px', border: '1px solid #e5e7eb' }}>
                        <Typography variant="h6" fontWeight={600} mb={2}>
                            Notas Adicionales
                        </Typography>
                        <TextField
                            fullWidth
                            multiline
                            rows={3}
                            placeholder="Ej: Sin cebolla, extra picante, timbre roto..."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    borderRadius: '12px',
                                    fontFamily: 'var(--font-family)'
                                }
                            }}
                        />
                    </Paper>
                </Stack>

                <Stack
                    sx={{
                        width: { xs: '100%', md: '400px' },
                        position: { xs: 'relative', md: 'sticky' },
                        top: { md: 20 },
                        height: 'fit-content'
                    }}
                >
                    <Paper elevation={0} sx={{ padding: { xs: 2, sm: 3 }, borderRadius: '16px', border: '1px solid #e5e7eb' }}>
                        <Typography variant="h6" fontWeight={600} mb={2}>
                            Resumen del Pedido
                        </Typography>

                        <Stack spacing={2} mb={2}>
                            {items.map((item) => (
                                <Stack
                                    key={item.id}
                                    direction="row"
                                    justifyContent="space-between"
                                    sx={{
                                        padding: '12px',
                                        borderRadius: '12px',
                                        background: '#f9fafb'
                                    }}
                                >
                                    <Stack>
                                        <Typography fontWeight={500} fontSize="0.95rem">
                                            {item.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {item.quantity} x ${item.price.toFixed(2)}
                                        </Typography>
                                    </Stack>
                                    <Typography fontWeight={600}>
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </Typography>
                                </Stack>
                            ))}
                        </Stack>

                        <Divider sx={{ my: 2 }} />

                        <Stack spacing={1.5}>
                            <Stack direction="row" justifyContent="space-between">
                                <Typography color="text.secondary">Subtotal</Typography>
                                <Typography fontWeight={500}>${totalPrice.toFixed(2)}</Typography>
                            </Stack>

                            <Divider />

                            <Stack direction="row" justifyContent="space-between">
                                <Typography variant="h6" fontWeight={700}>Total</Typography>
                                <Typography variant="h6" fontWeight={700} color="var(--color-primary)">
                                    ${totalPrice.toFixed(2)}
                                </Typography>
                            </Stack>
                        </Stack>

                        <Button
                            variant="contained"
                            fullWidth
                            onClick={handleSubmitOrder}
                            disabled={loading}
                            sx={{
                                mt: 3,
                                background: 'var(--gradient-primary)',
                                py: 1.5,
                                borderRadius: '25px',
                                fontFamily: 'var(--font-family)',
                                fontSize: '1rem',
                                fontWeight: 600,
                                boxShadow: "0 1px 15px rgba(36, 16, 35, 0.3)",
                                ':hover': {
                                    transform: 'translateY(-2px)'
                                },
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {loading ? 'Procesando...' : 'Confirmar Pedido'}
                        </Button>

                        <Alert severity="info" sx={{ mt: 2, borderRadius: '12px' }}>
                            <Typography variant="body2">
                                Tiempo estimado de entrega: 10-15 minutos
                            </Typography>
                        </Alert>
                    </Paper>
                </Stack>
            </Stack>
        </Stack>
    );
};