import { Grid, Stack } from "@mui/material";

import DashboardCard from "@/components/DashboardCard/DashboardCard.tsx";
import { useToken } from "@/services/TokenContext.tsx";
import { DASHBOARD_CARDS } from "@/utils/constants/DashboardCards.ts";
import { USER_ROLES, UserRoleKey } from "@/utils/constants/UserRoles.ts";

const DashboardModule = () => {
  const [tokenState] = useToken();
  const roleKey = tokenState.state === "LOGGED_IN" ? tokenState.tokens.role : USER_ROLES.NONE.key;

  return (
    <Stack
      width="100%"
      height="100%"
      gap={{ xs: "1rem", sm: "1.5rem" }}
      justifyContent="flex-start"
      alignItems="center"
      sx={{ padding: { xs: "0.5rem", sm: "1rem", md: "2rem" } }}
    >
      <Grid
        container
        spacing={{ xs: 1.5, sm: 2, md: 3 }}
        justifyContent="center"
        alignItems="flex-start"
        sx={{
          maxHeight: { xs: "calc(100vh - 2rem)", sm: "auto" },
          overflowY: { xs: "auto", sm: "visible" },
          width: "100%",
        }}
      >
        {DASHBOARD_CARDS.filter((card) => card.roles.includes(roleKey as UserRoleKey) || !card.roles).map((card) => (
          <Grid item key={card.label} xs={12} sm={6} md={4} lg={3} {...({} as any)}>
            <DashboardCard label={card.label} image={card.image} route={card.route} />
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
};

export default DashboardModule;
