import { USER_ROLES, UserRoleKey } from "./UserRoles";

export const MENU_BUTTONS = [
  {
    iconName: "Store",
    label: "Menú",
    route: "/",
    roles: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key, USER_ROLES.USER.key].map((role) => role as UserRoleKey),
  },
  {
    iconName: "Table",
    label: "Dashboard",
    route: "/dashboard",
    roles: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key].map((role) => role as UserRoleKey),
  },
  {
    iconName: "ShoppingCart",
    label: "Mi Pedido",
    route: "/order",
    roles: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key, USER_ROLES.USER.key].map((role) => role as UserRoleKey),
  },
  {
    iconName: "CheckCircle",
    label: "Pedidos Listos",
    route: "/orders/ready",
    roles: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key, USER_ROLES.USER.key].map((role) => role as UserRoleKey),
  },
  {
    iconName: "User",
    label: "Mi Usuario",
    route: "/user",
    roles: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key, USER_ROLES.USER.key].map((role) => role as UserRoleKey),
  },
] as const;
