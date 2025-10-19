import { Grid, Stack } from "@mui/material";
import {DASHBOARD_CARDS} from "@/utils/constants/DashboardCards.ts";
import {USER_ROLES, UserRoleKey} from "@/utils/constants/UserRoles.ts";
import DashboardCard from "@/components/DashboardCard/DashboardCard.tsx";
import {useToken} from "@/services/TokenContext.tsx";

const DashboardModule = () => {
    const [tokenState, ] = useToken();
    const roleKey = tokenState.state === 'LOGGED_IN' ? tokenState.tokens.role : USER_ROLES.NONE.key;

    return (
        <Stack width="100%" height="100%" gap="1.5rem" justifyContent='center' alignItems='center'>
            <Grid
                container
                spacing={2}
                justifyContent='center'
                alignItems='center'
            >
                {DASHBOARD_CARDS
                    .filter((card) => card.roles.includes(roleKey as UserRoleKey) || !card.roles)
                    .map((card) => (
                    <Grid key={card.label} xs={12} sm={6} md={4} lg={3}  {...({} as any)}>
                        <DashboardCard
                            label={card.label}
                            image={card.image}
                            route={card.route}
                        />
                    </Grid>
                ))}
            </Grid>
        </Stack>
    );
};

export default DashboardModule;