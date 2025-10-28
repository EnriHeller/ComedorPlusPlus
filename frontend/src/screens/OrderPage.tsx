import { Stack } from '@mui/material';
import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import {useToken} from "@/services/TokenContext.tsx";
import {PAGE_ROLES, USER_ROLES} from "@/utils/constants/UserRoles.ts";
import {ProtectedRoute} from "@/components/ProtectedStack/ProtectedStack.tsx";
import {OrderModule} from "@/components/OrderModule/OrderModule.tsx";

export const OrderPage = () => {
    const [tokenState] = useToken();
    const roleKey = tokenState.state === "LOGGED_IN" ? tokenState.tokens.role : USER_ROLES.NONE.key;

    return (
        <Stack flexDirection={"row"} margin={0} height={"100%"}>
            <ResponsiveAside />
            <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.MY_ORDER}>
                <OrderModule />
            </ProtectedRoute>
        </Stack>
    );
};