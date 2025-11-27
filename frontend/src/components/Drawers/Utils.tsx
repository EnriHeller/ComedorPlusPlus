import { Button, Stack, Typography } from "@mui/material";

import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import { DrawerTitleProps } from "@/utils/interfaces/components/components.ts";

export const DrawerTitle = ({ onClose, title, variant = "h5" }: DrawerTitleProps) => {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
      <Typography variant={variant} fontWeight={600}>
        {title}
      </Typography>
      <CustomIconButton iconName="X" onClick={onClose} iconColor="var(--color-cream)" />
    </Stack>
  );
};

export const DrawerButton = ({ onClose, title }: DrawerTitleProps) => {
  return (
    <Button
      variant="contained"
      sx={{ mt: 3, backgroundColor: "var(--color-wine)", fontFamily: "var(--font-family)", fontWeight: "400" }}
      fullWidth
      onClick={onClose}
    >
      {title}
    </Button>
  );
};
