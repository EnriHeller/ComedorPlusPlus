import { ColumnDef } from "@tanstack/react-table";

import { SelectableCell } from "@/components/OptionsCell/OptionsCell.tsx";
import { shortName } from "@/utils/helpers/shortName.ts";
import { UsersResponse } from "@/utils/interfaces/services.ts";
import {getUserStyles} from "@/styles/styles.ts";
import {USER_ROLES} from "@/utils/constants/UserRoles.ts";

export const getEmployeesColumns = (
    handleRoleChange: (id: string, role: string) => void,
): ColumnDef<UsersResponse>[] => [
    { accessorKey: "username", header: "Nombre", cell: ({ row }) => <>{shortName(row.original.username, 11)}</> },
    { accessorKey: "surname", header: "Apellido", cell: ({ row }) => <>{shortName(row.original.surname, 11)}</> },
    {
        accessorKey: "role",
        header: "Rol",
        cell: ({ row }) => {
            // Buscar label correspondiente a la key actual
            const currentRoleKey = row.original.role; // ej: "ROLE_CHEF"
            const currentRoleLabel = Object.values(USER_ROLES).find(r => r.key === currentRoleKey)?.label ?? currentRoleKey;

            // Opciones a mostrar en el menu: {label, key}
            const roleOptions = Object.values(USER_ROLES);

            return (
                <SelectableCell
                    row={row}
                    valueKey="role"
                    options={roleOptions.map(r => ({ label: r.label, key: r.key }))}
                    onSelect={(id, newKey) => handleRoleChange(id, newKey)}
                    getStyles={getUserStyles}
                    currentLabel={currentRoleLabel}
                />
            );
        },
    },
];