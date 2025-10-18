export const USER_ROLES = {
    CHEF: { key: 'ROLE_CHEF', label: 'Chef' },
    ADMIN: { key: 'ROLE_ADMIN', label: 'Admin' },
    USER: { key: 'ROLE_USER', label: 'Cliente' },
    NONE: { key: '', label: 'Sin Rol' },
} as const;

export type UserRoleKey = typeof USER_ROLES[keyof typeof USER_ROLES]['key'];
export type UserRoleLabel = typeof USER_ROLES[keyof typeof USER_ROLES]['label'];

