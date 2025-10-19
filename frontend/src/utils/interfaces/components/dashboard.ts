import {UserRoleKey} from "@/utils/constants/UserRoles.ts";

export interface DashboardCardProps {
    label: string,
    route: string,
    image: string;
    roles?: UserRoleKey[],
}