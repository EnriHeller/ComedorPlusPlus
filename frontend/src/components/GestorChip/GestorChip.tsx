import { Box } from "@mui/material";

interface GestorChipProps {
  text: string;
  background: string;
  border: string;
  color: string;
}

export const GestorChip = ({ text, background, border, color }: GestorChipProps) => (
  <Box
    sx={{
      padding: "4px 10px",
      borderRadius: "6px",
      fontWeight: 600,
      display: "inline-block",
      fontSize: "0.8rem",
      textTransform: "capitalize",
      background,
      border,
      color,
    }}
  >
    {text}
  </Box>
);
