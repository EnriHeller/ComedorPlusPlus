import { Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import LoadingOverlay from "@/components/LoadingSpinner/LoadingOverlay";
import { AdditionalNotes } from "@/components/OrderModule/AdditionalNotes";
import { EmptyCart } from "@/components/OrderModule/EmptyCart";
import { OrderSummary } from "@/components/OrderModule/OrderSummary";
import { PaymentMethodSelector } from "@/components/OrderModule/PaymentMethodSelector";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { cartService } from "@/services/CartService.ts";
import { ordersService } from "@/services/OrderService.ts";
import { paymentsService } from "@/services/PaymentsService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { useUserId } from "@/utils/helpers/getRole";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import type { CartRes, OrderComboCreate, OrderProductCreate, OrdersResponse } from "@/utils/interfaces/services";

export const OrderModule = () => {
  const [, setPath] = useLocation();
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const [paymentMethod, setPaymentMethod] = useState("efectivo");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const userId = useUserId();
  const [cart, setCart] = useState<CartRes | undefined>(undefined);

  const itemsLength = (cart?.products.length || 0) + (cart?.combos.length || 0);

  const fetchCart = async () => {
    if (!userId) return;
    try {
      const token = await getToken();
      const res = await cartService.getOrCreateCart(token, String(userId));
      const data = await handleResponse(res, (json) => json as CartRes[]);
      setCart(data[0]);
    } catch (error) {
      showSnackbar("No se pudo cargar tu carrito", "error", "Por favor, intente nuevamente más tarde.");
    }
  };

  // El sleep es usado unicamente para mockear el pago
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const [dots, setDots] = useState("");

  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setDots((d) => (d.length === 3 ? "" : d + "."));
    }, 300);

    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    if (!userId) return;
    fetchCart();
  }, [userId]);

  const validateCardData = () => {
    // Validar numero
    if (cardNumber.replace(/\s/g, "").length !== 16) {
      showSnackbar("Número de tarjeta inválido", "error");
      return false;
    }

    // Validar nombre
    const trimmedName = cardName.trim();

    if (trimmedName.length < 5) {
      showSnackbar("Nombre del titular muy corto", "error");
      return false;
    }

    if (trimmedName.length > 255) {
      showSnackbar("Nombre del titular muy largo", "error");
      return false;
    }

    const nameParts = trimmedName.split(/\s+/); // separa por espacios
    if (nameParts.length < 2) {
      showSnackbar("Ingrese nombre y apellido del titular", "error");
      return false;
    }

    // Validar vencimiento
    if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
      showSnackbar("Formato de vencimiento inválido", "error");
      return false;
    }

    const [monthStr, yearStr] = cardExpiry.split("/");
    const month = parseInt(monthStr, 10);
    const year = parseInt(yearStr, 10);

    // Mes valido
    if (month < 1 || month > 12) {
      showSnackbar("Mes de vencimiento inválido", "error");
      return false;
    }

    // Que no este vencida
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1; // getMonth() empieza en 0
    const currentYear = currentDate.getFullYear() % 100; // toma solo los ultimos 2 dígitos

    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      showSnackbar("La tarjeta está vencida", "error");
      return false;
    }

    // Validar CVV (Existen de 3 y 4 caracteres)
    if (cardCvv.length < 3 || cardCvv.length > 4) {
      showSnackbar("CVV inválido", "error");
      return false;
    }

    return true;
  };

  const handleSubmitOrder = async () => {
    if (itemsLength === 0) {
      showSnackbar("Carrito vacío", "error");
      return;
    }

    if (paymentMethod === "tarjeta" && !validateCardData()) return;

    try {
      setLoading(true);
      const token = await getToken();

      // Crear orden
      const orderResponse = await ordersService.createOrder(token, {
        name: String(userId),
        price: cart?.totalPrice || 0,
        userId: Number(userId),
      });
      const order = await handleResponse(orderResponse, (json) => json as OrdersResponse);

      // Agregar productos y combos a la orden
      const products = cart?.products.map(
        (p): OrderProductCreate => ({
          productId: p.productId,
          quantity: p.quantity,
        }),
      );

      const combos = cart?.combos.map(
        (c): OrderComboCreate => ({
          comboId: c.comboId,
          quantity: c.quantity,
        }),
      );

      await ordersService.addProductsToOrder(token, order.id, products || []);
      await ordersService.addCombosToOrder(token, order.id, combos || []);

      // Crear pago
      const paymentType = paymentMethod === "tarjeta" ? "CARD" : paymentMethod === "billetera" ? "WALLET" : "CASH";

      const paymentPayload = {
        orderId: order.id,
        amount: cart?.totalPrice || 0,
        type: paymentType,
      };

      const paymentResponse = await paymentsService.createPayment(token, paymentPayload);

      // Simulo tiempo de espera del pago
      await sleep(1500);
      await handleResponse(paymentResponse, (json) => json);

      setLoading(false);
      showSnackbar("¡Pedido realizado correctamente!", "success");
      await cartService.clearCart(token, String(cart?.id));

      // Esperar para que el usuario vea el mensaje
      await sleep(1000);

      setPath("/orders");
    } catch (error) {
      showSnackbar("Hubo un error al procesar el pago. Intenta nuevamente.", "error");
    } finally {
      setLoading(false);
    }
  };

  if (itemsLength === 0) {
    return <EmptyCart snackBarProps={snackBarProps} closeSnackbar={closeSnackbar} />;
  }

  return (
    <Stack
      sx={{
        width: "100%",
        height: "100%",
        overflowY: "auto",
        padding: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <LoadingOverlay
        open={loading}
        message={paymentMethod === "efectivo" ? `Creando pedido${dots}` : `Procesando pago${dots}`}
      />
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
        direction={{ xs: "column", md: "row" }}
        spacing={3}
        sx={{ maxWidth: "1400px", margin: "0 auto", width: "100%" }}
      >
        <Stack flex={1} spacing={3}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography variant="h4" fontWeight={700}>
              Finalizar Pedido
            </Typography>
            <CustomIconButton
              iconName="ArrowLeft"
              onClick={() => setPath("/menu")}
              iconSize={20}
              styles={{
                background: "transparent !important",
                padding: "8px !important",
                borderRadius: "12px !important",
                transition: "all 0.2s ease !important",
                border: "1px solid #e5e7eb !important",
                ":hover": {
                  background: "#f3f4f6 !important",
                  transform: "translateX(-4px) !important",
                },
              }}
            />
          </Stack>

          <PaymentMethodSelector
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            cardNumber={cardNumber}
            setCardNumber={setCardNumber}
            cardName={cardName}
            setCardName={setCardName}
            cardExpiry={cardExpiry}
            setCardExpiry={setCardExpiry}
            cardCvv={cardCvv}
            setCardCvv={setCardCvv}
          />

          <AdditionalNotes notes={notes} setNotes={setNotes} />
        </Stack>

        <OrderSummary cart={cart} loading={loading} onSubmit={handleSubmitOrder} />
      </Stack>
    </Stack>
  );
};
