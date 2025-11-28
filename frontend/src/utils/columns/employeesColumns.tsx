import { ColumnDef } from "@tanstack/react-table";

import { SelectableCell } from "@/components/OptionsCell/OptionsCell.tsx";
import { getUserStyles } from "@/styles/styles.ts";
import { CHANGE_ROLES, USER_ROLES } from "@/utils/constants/UserRoles.ts";
import { shortName } from "@/utils/helpers/shortName.ts";
import type { UsersResponse } from "@/utils/interfaces/services";

export const getEmployeesColumns = (
  handleRoleChange: (id: string, role: string) => void,
): ColumnDef<UsersResponse>[] => [
  { accessorKey: "username", header: "Nombre", cell: ({ row }) => <>{shortName(row.original.username, 11)}</> },
  { accessorKey: "surname", header: "Apellido", cell: ({ row }) => <>{shortName(row.original.surname, 11)}</> },
  {
    accessorKey: "role",
    header: "Rol",
    cell: ({ row }) => {
      const currentRoleKey = row.original.role;
      const currentRoleLabel = Object.values(USER_ROLES).find((r) => r.key === currentRoleKey)?.label ?? currentRoleKey;

      const roleOptions = Object.values(CHANGE_ROLES);

      return (
        <SelectableCell
          row={row}
          valueKey="role"
          options={roleOptions.map((r) => ({ label: r.label, key: r.key }))}
          onSelect={(id, newKey) => handleRoleChange(id, newKey)}
          getStyles={getUserStyles}
          currentLabel={currentRoleLabel}
        />
      );
    },
  },
];
