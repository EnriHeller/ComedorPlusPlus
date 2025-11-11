import { Button, Menu, MenuItem } from "@mui/material";
import { useState } from "react";
import {SelectableCellProps} from "@/utils/interfaces/components/components.ts";

export const SelectableCell = ({ row, options, onSelect, getStyles, currentLabel }: SelectableCellProps) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleSelect = (newKey: string) => {
        onSelect(row.original.id, newKey);
        handleClose();
    };

    const valueLabel = currentLabel ?? row.original.role;
    const style = getStyles ? getStyles(row.original.role) : { bg: "#f9fafb", border: "#d1d5db", hover: "#f3f4f6", shadow: "none" };

    return (
        <>
            <Button
                size="small"
                sx={{
                    background: `${style.bg} !important`,
                    border: `1px solid ${style.border} !important`,
                    borderRadius: "20px !important",
                    padding: "6px 16px !important",
                    color: style.border,
                    textTransform: "none",
                    fontWeight: 500,
                    fontFamily: "var(--font-family)",
                    "&:hover": { backgroundColor: `${style.hover} !important`, boxShadow: style.shadow },
                }}
                onClick={handleOpen}
            >
                {valueLabel}
            </Button>

            <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
                {options.map(option => (
                    <MenuItem key={option.key} onClick={() => handleSelect(option.key)}>
                        {option.label}
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
};
