import { Button, Stack, Typography } from "@mui/material";

export const UploadImage = ({ setImage, setPreview, preview }: any) => {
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
          borderRadius: "1rem",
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
        <input
          hidden
          accept="image/*"
          type="file"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setImage(file);
              setPreview(URL.createObjectURL(file));
            }
          }}
        />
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
