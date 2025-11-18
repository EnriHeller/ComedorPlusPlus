import { Button, Stack, Typography } from "@mui/material";

import { compressImageToBase64 } from "../../utils/imageCompression";

export const UploadImage = ({ setImage, setPreview, preview }: any) => {
  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        // Comprimir la imagen a base64 (máx 255 caracteres)
        const compressedBase64 = await compressImageToBase64(file);

        // Guardar el base64 comprimido
        setImage(compressedBase64);

        // Mostrar preview usando el base64
        setPreview(compressedBase64);
      } catch (error) {
        console.error("Error al comprimir la imagen:", error);
        alert("Error al procesar la imagen. Por favor, intenta con otra imagen.");
      }
    }
  };

  return (
    <Stack gap={1} sx={{ width: "100%", boxSizing: "border-box" }}>
      <Typography
        variant="body1"
        fontWeight={500}
        fontFamily={"var(--font-family)"}
        sx={{
          fontSize: { xs: "0.875rem", sm: "1rem" },
        }}
      >
        Cargar Imagen
      </Typography>
      <Button
        variant="outlined"
        component="label"
        sx={{
          borderRadius: "30px",
          textTransform: "none",
          fontFamily: "var(--font-family)",
          borderColor: "var(--color-secondary)",
          color: "var(--color-secondary)",
          padding: { xs: "0.625rem 1rem", sm: "0.75rem 1.5rem" },
          fontSize: { xs: "0.875rem", sm: "1rem" },
          width: "100%",
          boxSizing: "border-box",
          "&:hover": {
            backgroundColor: "transparent",
            boxShadow: "0 1px 15px rgba(36, 16, 35, 0.3)",
          },
        }}
      >
        Seleccionar archivo
        <input hidden accept="image/*" type="file" onChange={handleImageChange} />
      </Button>

      {preview && (
        <img
          src={preview}
          alt="Vista previa"
          style={{
            marginTop: "0.5rem",
            width: "100%",
            maxWidth: "100%",
            height: "auto",
            maxHeight: "200px",
            objectFit: "contain",
            borderRadius: "0.5rem",
            border: "1px solid #ccc",
            boxSizing: "border-box",
          }}
        />
      )}
    </Stack>
  );
};
