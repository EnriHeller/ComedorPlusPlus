import { Card, CardContent, CardMedia, Stack, Typography } from "@mui/material";
import {DashboardCardProps} from "@/utils/interfaces/components/dashboard.ts";
import {useLocation} from "wouter";

const DashboardCard = ({ label, route, image }: DashboardCardProps) => {
    const [, setLocation] = useLocation();
    return (
        <Stack onClick={() => {setLocation(route)}}>
            <Card
                sx={{
                    width: '24rem',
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
