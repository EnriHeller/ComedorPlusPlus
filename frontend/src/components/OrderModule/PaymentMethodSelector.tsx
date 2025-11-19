import {
  Box,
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

interface PaymentMethodSelectorProps {
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
  cardNumber: string;
  setCardNumber: (value: string) => void;
  cardName: string;
  setCardName: (value: string) => void;
  cardExpiry: string;
  setCardExpiry: (value: string) => void;
  cardCvv: string;
  setCardCvv: (value: string) => void;
}

export const PaymentMethodSelector = ({
  paymentMethod,
  setPaymentMethod,
  cardNumber,
  setCardNumber,
  cardName,
  setCardName,
  cardExpiry,
  setCardExpiry,
  cardCvv,
  setCardCvv,
}: PaymentMethodSelectorProps) => {
  return (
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
  );
};
