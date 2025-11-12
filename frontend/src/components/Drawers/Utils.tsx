import { Stack, Typography } from "@mui/material";

import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import { DrawerTitleProps } from "@/utils/interfaces/components/components.ts";

export const DrawerTitle = ({ onClose, title }: DrawerTitleProps) => {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
      <Typography variant="h5" fontWeight={600}>
        {title}
      </Typography>
      <CustomIconButton iconName="X" onClick={onClose} iconColor="var(--color-cream)" />
    </Stack>
  );
};
