import { Paper, TextField, Typography } from "@mui/material";

interface AdditionalNotesProps {
  notes: string;
  setNotes: (notes: string) => void;
}

export const AdditionalNotes = ({ notes, setNotes }: AdditionalNotesProps) => {
  return (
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
  );
};
