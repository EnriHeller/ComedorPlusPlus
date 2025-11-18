import { Stack, Typography } from "@mui/material";
import { useLocation } from "wouter";

import AsideButton from "@/components/AsideButton/AsideButton.tsx";
import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import { useToken } from "@/services/TokenContext.tsx";
import { MENU_BUTTONS } from "@/utils/constants/MenuButtons.ts";
import { USER_ROLES, UserRoleKey } from "@/utils/constants/UserRoles.ts";
import { LOGGED_OUT_STATUS, useUserRole } from "@/utils/helpers/getRole.ts";
import { IconName } from "@/utils/interfaces/components/icons.ts";

import logo from "../../media/pictures/logo.png";

const AsideBar = ({ mobile }: any) => {
  const [, setPath] = useLocation();
  const [, setTokenState] = useToken();
  const roleKey = useUserRole();
  const roleLabel = Object.values(USER_ROLES).find((r) => r.key === roleKey)?.label ?? "Sin Rol";

  const handleLogOut = () => {
    setTokenState({ state: LOGGED_OUT_STATUS });
  };

  return (
    <Stack
      sx={{
        display: mobile ? "flex" : { xs: "none", sm: "flex" },
        minWidth: "7.5rem",
        maxWidth: "7.5rem",
        backgroundColor: "var(--color-cream)",
        borderRadius: "0.5rem",
        padding: mobile ? "5rem 0.75rem 1.25rem 0.75rem" : "1.25rem 0.75rem",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.15)",
        height: "100%",
        flexDirection: "column",
        alignItems: "center",
        gap: "2rem",
        justifyContent: "space-between",
      }}
    >
      <Stack gap={"2rem"} alignItems="center">
        <img
          src={logo}
          alt="Logo"
          style={{
            filter: "drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.25))",
            maxWidth: "7.5rem",
            marginRight: "0.75rem",
            cursor: "pointer",
          }}
          onClick={() => setPath("/")}
        />
        <Typography color="var(--color-neutral)" fontSize={16} textAlign="center" fontFamily="var(--font-family)">
          {roleLabel}
        </Typography>
      </Stack>

      <Stack gap={"1rem"} sx={{ flex: 1, overflowY: "auto", paddingY: "1rem" }}>
        {MENU_BUTTONS.filter((button) => button.roles.includes(roleKey as UserRoleKey) || !button.roles).map(
          (button, i) => (
            <AsideButton key={i} iconName={button.iconName} label={button.label} route={button.route} />
          ),
        )}
      </Stack>

      <Stack paddingBottom="2rem">
        <CustomIconButton iconName={"LogOut" as IconName} iconColor={"var(--color-light)"} onClick={handleLogOut} />
      </Stack>
    </Stack>
  );
};

export default AsideBar;
