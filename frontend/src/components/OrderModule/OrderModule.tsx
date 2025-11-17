import {
  Alert,
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {useEffect, useState} from "react";
import { useLocation } from "wouter";

import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { ordersService } from "@/services/OrderService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import {CartRes, OrderComboCreate, OrderProductCreate, OrdersResponse} from "@/utils/interfaces/services.ts";
import { paymentsService } from "@/services/PaymentsService.ts";
import {cartService} from "@/services/CartService.ts";
import {useUserId} from "@/utils/helpers/getRole.ts";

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
  const items = cart?.products.concat(cart?.combos)
  console.log(cart)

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


  const validateCardData = () => {
    if (cardNumber.replace(/\s/g, "").length !== 16) {
      showSnackbar("Número de tarjeta inválido", "error");
      return false;
    }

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

    if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
      showSnackbar("Formato de vencimiento inválido", "error");
      return false;
    }

    const [monthStr, yearStr] = cardExpiry.split("/");
    const month = parseInt(monthStr, 10);
    const year = parseInt(yearStr, 10);

    if (month < 1 || month > 12) {
      showSnackbar("Mes de vencimiento inválido", "error");
      return false;
    }

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1; // getMonth() empieza en 0
    const currentYear = currentDate.getFullYear() % 100; // toma solo los ultimos 2 dígitos

    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      showSnackbar("La tarjeta está vencida", "error");
      return false;
    }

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

      const orderResponse = await ordersService.createOrder(token, {
          name: String(userId),
          price: cart?.totalPrice || 0,
      });
      const order = await handleResponse(orderResponse, (json) => json as OrdersResponse);

      const products = cart?.products.map((p) => ({
          productId: p.productId,
          quantity: p.quantity
      } as OrderProductCreate))

      const combos = cart?.combos.map((p) => ({
          comboId: p.comboId,
          quantity: p.quantity
      } as OrderComboCreate))

      await ordersService.addProductsToOrder(token, order.id, products || []);
      await ordersService.addCombosToOrder(token, order.id, combos || []);

      const paymentType =
        paymentMethod === "tarjeta" ? "CARD" :
        paymentMethod === "billetera" ? "WALLET" : "CASH";

      const paymentPayload = {
        orderId: order.id,
        studentId: userId,
        amount: cart?.totalPrice || 0,
        type: paymentType,
      };

      await paymentsService.createPayment(token, paymentPayload);

      showSnackbar("¡Pedido realizado correctamente!", "success");
      await cartService.clearCart(token, String(cart?.id));
      setPath("/orders");
    } catch (error) {
      showSnackbar("Error al procesar el pedido", "error");
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
      if (!userId) return;
      fetchCart();
  }, [userId]);

  return (
      <>
          {!cart || itemsLength === 0 ? (
              <Stack
              sx={{
              width: "100%",
              height: "100%",
              alignItems: "center",
              justifyContent: "center",
              padding: { xs: 2, sm: 3 },
          }}>
              <Box sx={{ textAlign: "center" }}>
                  <Typography variant="h5" fontWeight={600} mb={2}>
                      Tu carrito está vacío
                  </Typography>
                  <Typography color="text.secondary" mb={3}>
                      Agrega productos para realizar un pedido
                  </Typography>
                  <Button
                      variant="contained"
                      onClick={() => setPath("/menu")}
                      sx={{
                          background: "var(--gradient-primary)",
                          borderRadius: "25px",
                          padding: "12px 32px",
                          fontFamily: "var(--font-family)",
                      }}
                  >
                      Ver Menú
                  </Button>
              </Box>
              </Stack>

        ) : (
              <Stack
                  sx={{
                      width: "100%",
                      height: "100%",
                      overflowY: "auto",
                      padding: { xs: 2, sm: 3, md: 4 },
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

                          <Paper elevation={0} sx={{ padding: { xs: 2, sm: 3 }, borderRadius: "16px", border: "1px solid #e5e7eb" }}>
                              <FormControl component="fieldset" fullWidth>
                                  <FormLabel component="legend" sx={{ fontWeight: 600, fontSize: "1.1rem", mb: 2, color: "#1f2937" }}>
                                      Método de Pago
                                  </FormLabel>
                                  <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                                      <FormControlLabel
                                          value="efectivo"
                                          control={<Radio />}
                                          label="Efectivo"
                                          sx={{
                                              padding: "12px",
                                              borderRadius: "12px",
                                              border: paymentMethod === "efectivo" ? "2px solid var(--color-primary)" : "1px solid #e5e7eb",
                                              mb: 1,
                                              background: paymentMethod === "efectivo" ? "#f3f4f6" : "transparent",
                                              transition: "all 0.2s ease",
                                          }}
                                      />
                                      <FormControlLabel
                                          value="billetera"
                                          control={<Radio />}
                                          label="Billetera Virtual"
                                          sx={{
                                              padding: "12px",
                                              borderRadius: "12px",
                                              border: paymentMethod === "billetera" ? "2px solid var(--color-primary)" : "1px solid #e5e7eb",
                                              mb: 1,
                                              background: paymentMethod === "billetera" ? "#f3f4f6" : "transparent",
                                              transition: "all 0.2s ease",
                                          }}
                                      />
                                      <FormControlLabel
                                          value="tarjeta"
                                          control={<Radio />}
                                          label="Tarjeta de Crédito/Débito"
                                          sx={{
                                              padding: "12px",
                                              borderRadius: "12px",
                                              border: paymentMethod === "tarjeta" ? "2px solid var(--color-primary)" : "1px solid #e5e7eb",
                                              mb: 1,
                                              background: paymentMethod === "tarjeta" ? "#f3f4f6" : "transparent",
                                              transition: "all 0.2s ease",
                                          }}
                                      />
                                  </RadioGroup>
                              </FormControl>

                              {/* Formulario de Tarjeta */}
                              {paymentMethod === "tarjeta" && (
                                  <Box
                                      sx={{
                                          mt: 3,
                                          animation: "slideDown 0.3s ease",
                                          "@keyframes slideDown": {
                                              from: { opacity: 0, transform: "translateY(-10px)" },
                                              to: { opacity: 1, transform: "translateY(0)" },
                                          },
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
                                                  const value = e.target.value.replace(/\s/g, "");
                                                  if (value.length <= 16 && /^\d*$/.test(value)) {
                                                      setCardNumber(value.replace(/(\d{4})/g, "$1 ").trim());
                                                  }
                                              }}
                                              sx={{
                                                  "& .MuiOutlinedInput-root": {
                                                      borderRadius: "12px",
                                                      fontFamily: "var(--font-family)",
                                                  },
                                              }}
                                          />
                                          <TextField
                                              fullWidth
                                              label="Nombre del Titular"
                                              placeholder="JUAN PEREZ"
                                              value={cardName}
                                              onChange={(e) => setCardName(e.target.value.toUpperCase())}
                                              sx={{
                                                  "& .MuiOutlinedInput-root": {
                                                      borderRadius: "12px",
                                                      fontFamily: "var(--font-family)",
                                                  },
                                              }}
                                          />
                                          <Stack direction="row" spacing={2}>
                                              <TextField
                                                  fullWidth
                                                  label="Vencimiento"
                                                  placeholder="MM/AA"
                                                  value={cardExpiry}
                                                  onChange={(e) => {
                                                      const value = e.target.value.replace(/\D/g, "");
                                                      if (value.length <= 4) {
                                                          const formatted = value.length >= 2 ? `${value.slice(0, 2)}/${value.slice(2)}` : value;
                                                          setCardExpiry(formatted);
                                                      }
                                                  }}
                                                  sx={{
                                                      "& .MuiOutlinedInput-root": {
                                                          borderRadius: "12px",
                                                          fontFamily: "var(--font-family)",
                                                      },
                                                  }}
                                              />
                                              <TextField
                                                  fullWidth
                                                  label="CVV"
                                                  placeholder="123"
                                                  type="password"
                                                  value={cardCvv}
                                                  onChange={(e) => {
                                                      const value = e.target.value.replace(/\D/g, "");
                                                      if (value.length <= 4) {
                                                          setCardCvv(value);
                                                      }
                                                  }}
                                                  sx={{
                                                      "& .MuiOutlinedInput-root": {
                                                          borderRadius: "12px",
                                                          fontFamily: "var(--font-family)",
                                                      },
                                                  }}
                                              />
                                          </Stack>
                                      </Stack>
                                  </Box>
                              )}

                              {/* QR de Billetera Virtual */}
                              {paymentMethod === "billetera" && (
                                  <Box
                                      sx={{
                                          mt: 3,
                                          textAlign: "center",
                                          animation: "slideDown 0.3s ease",
                                          "@keyframes slideDown": {
                                              from: { opacity: 0, transform: "translateY(-10px)" },
                                              to: { opacity: 1, transform: "translateY(0)" },
                                          },
                                      }}
                                  >
                                      <Divider sx={{ mb: 2 }} />
                                      <Typography variant="subtitle2" fontWeight={600} mb={2} color="text.secondary">
                                          Escaneá el código QR
                                      </Typography>
                                      <Box
                                          sx={{
                                              display: "inline-block",
                                              padding: "20px",
                                              background: "white",
                                              borderRadius: "16px",
                                              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                          }}
                                      >
                                          <img
                                              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://mercadopago.com/pago/ejemplo"
                                              alt="QR de pago"
                                              style={{
                                                  width: "200px",
                                                  height: "200px",
                                                  display: "block",
                                              }}
                                          />
                                      </Box>
                                      <Stack spacing={1} mt={2} sx={{ background: "#f9fafb", padding: "12px", borderRadius: "12px" }}>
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

                          <Paper elevation={0} sx={{ padding: { xs: 2, sm: 3 }, borderRadius: "16px", border: "1px solid #e5e7eb" }}>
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
                                      "& .MuiOutlinedInput-root": {
                                          borderRadius: "12px",
                                          fontFamily: "var(--font-family)",
                                      },
                                  }}
                              />
                          </Paper>
                      </Stack>

                      <Stack
                          sx={{
                              width: { xs: "100%", md: "400px" },
                              position: { xs: "relative", md: "sticky" },
                              top: { md: 20 },
                              height: "fit-content",
                          }}
                      >
                          <Paper elevation={0} sx={{ padding: { xs: 2, sm: 3 }, borderRadius: "16px", border: "1px solid #e5e7eb" }}>
                              <Typography variant="h6" fontWeight={600} mb={2}>
                                  Resumen del Pedido
                              </Typography>

                              <Stack spacing={2} mb={2}>
                                  {items?.map((item) => (
                                      <Stack
                                          key={item.id}
                                          direction="row"
                                          justifyContent="space-between"
                                          sx={{
                                              padding: "12px",
                                              borderRadius: "12px",
                                              background: "#f9fafb",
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
                                          <Typography fontWeight={600}>${(item.price * item.quantity).toFixed(2)}</Typography>
                                      </Stack>
                                  ))}
                              </Stack>

                              <Divider sx={{ my: 2 }} />

                              <Stack spacing={1.5}>
                                  <Stack direction="row" justifyContent="space-between">
                                      <Typography color="text.secondary">Subtotal</Typography>
                                      <Typography fontWeight={500}>${cart?.totalPrice}</Typography>
                                  </Stack>

                                  <Divider />

                                  <Stack direction="row" justifyContent="space-between">
                                      <Typography variant="h6" fontWeight={700}>
                                          Total
                                      </Typography>
                                      <Typography variant="h6" fontWeight={700} color="var(--color-primary)">
                                          ${cart?.totalPrice}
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
                                      background: "var(--gradient-primary)",
                                      py: 1.5,
                                      borderRadius: "25px",
                                      fontFamily: "var(--font-family)",
                                      fontSize: "1rem",
                                      fontWeight: 600,
                                      boxShadow: "0 1px 15px rgba(36, 16, 35, 0.3)",
                                      ":hover": {
                                          transform: "translateY(-2px)",
                                      },
                                      transition: "all 0.3s ease",
                                  }}
                              >
                                  {loading ? "Procesando..." : "Confirmar Pedido"}
                              </Button>

                              <Alert severity="info" sx={{ mt: 2, borderRadius: "12px" }}>
                                  <Typography variant="body2">Tiempo estimado de entrega: 10-15 minutos</Typography>
                              </Alert>
                          </Paper>
                      </Stack>
                  </Stack>
              </Stack>
          )}
      </>
  );
};
