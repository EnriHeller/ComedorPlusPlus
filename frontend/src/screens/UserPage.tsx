import { Stack } from "@mui/material";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import { UserProfile } from "@/components/UserProfile/UserProfile.tsx";
import { useToken } from "@/services/TokenContext.tsx";
import { PAGE_ROLES, USER_ROLES } from "@/utils/constants/UserRoles.ts";

export const UserPage = () => {
  const [tokenState] = useToken();
  const roleKey = tokenState.state === "LOGGED_IN" ? tokenState.tokens.role : USER_ROLES.NONE.key;
  return (
    <Stack flexDirection={"row"} margin={0} height={"100%"}>
      <ResponsiveAside />
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.MY_USER}>
        <UserProfile />
      </ProtectedRoute>
    </Stack>
  );
};
