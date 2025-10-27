import { Stack, Typography } from "@mui/material";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";

export const OrderPage = () => {
  return (
    <Stack flexDirection={"row"} margin={0} height={"100%"}>
      <ResponsiveAside />
      <Typography> Mi Pedido </Typography>
    </Stack>
  );
};
