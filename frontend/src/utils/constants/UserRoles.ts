export const USER_ROLES = {
  CHEF: { key: "ROLE_CHEF", label: "Chef" },
  ADMIN: { key: "ROLE_ADMIN", label: "Admin" },
  USER: { key: "ROLE_USER", label: "Cliente" },
} as const;

export const CHANGE_ROLES = {
    CHEF: { key: "ROLE_CHEF", label: "Chef" },
    USER: { key: "ROLE_USER", label: "Cliente" },
} as const;

export type UserRoleKey = (typeof USER_ROLES)[keyof typeof USER_ROLES]["key"];

export const PAGE_ROLES = {
  DASHBOARD: [USER_ROLES.ADMIN.key, USER_ROLES.CHEF.key],
  PRODUCTS_GESTOR: [USER_ROLES.ADMIN.key],
  INGREDIENTS_GESTOR: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key],
  EMPLOYEES_GESTOR: [USER_ROLES.ADMIN.key],
  SALES_GESTOR: [USER_ROLES.ADMIN.key],
  COMBOS_GESTOR: [USER_ROLES.ADMIN.key],
  ORDERS_GESTOR: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key],
  MY_USER: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key, USER_ROLES.USER.key],
  MY_ORDER: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key, USER_ROLES.USER.key],
  ROOT: [USER_ROLES.CHEF.key, USER_ROLES.ADMIN.key, USER_ROLES.USER.key],
};
