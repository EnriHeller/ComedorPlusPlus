import { Card, CardContent, CardMedia, Stack, Typography } from "@mui/material";
import { useLocation } from "wouter";

import { DashboardCardProps } from "@/utils/interfaces/components/dashboard.ts";

const DashboardCard = ({ label, route, image }: DashboardCardProps) => {
  const [, setLocation] = useLocation();
  return (
    <Stack
      onClick={() => {
        setLocation(route);
      }}
    >
      <Card
        sx={{
          width: "100%",
          minWidth: {
            xs: "12.5rem",
            sm: "18rem",
            md: "24rem",
          },
          maxWidth: {
            xs: "12.5rem",
            sm: "18rem",
            md: "24rem",
          },
          borderRadius: 2,
          boxShadow: 3,
          cursor: "pointer",
          transition: "0.2s ease",
          "&:hover": { boxShadow: 6 },
        }}
      >
        <CardMedia component="img" height="160" image={image} alt={label} />
        <CardContent>
          <Stack display="flex" flexDirection="row" justifyContent="space-between">
            <Typography variant="h6" fontWeight={600} fontFamily={"var(--font-family)"}>
              {label}
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
};

export default DashboardCard;
