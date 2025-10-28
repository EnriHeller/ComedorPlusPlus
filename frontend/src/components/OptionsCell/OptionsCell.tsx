import { Menu, MenuItem, Button } from "@mui/material";
import { useState } from "react";

export const OptionsCell = ({ row, onChangeStatus }: any) => {

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => setAnchorEl(null);

    const handleSelect = (newStatus: string) => {
        onChangeStatus(row.original.id, newStatus);
        handleClose();
    };

    const getStatusStyles = (status: string) => {
        const statusColors: Record<string, { bg: string; border: string; hover: string; shadow: string}> = {
            CANCELED: {
                bg: 'rgba(239, 68, 68, 0.1)',
                border: '#ef4444',
                hover: 'rgba(239, 68, 68, 0.2)',
                shadow: '0 2px 8px rgba(239, 68, 68, 0.3)',
            },
            PENDING: {
                bg: 'rgba(156, 163, 175, 0.1)',
                border: '#9ca3af',
                hover: 'rgba(156, 163, 175, 0.2)',
                shadow: '0 2px 8px rgba(156, 163, 175, 0.3)'
            },
            PROCESSING: {
                bg: 'rgba(251, 191, 36, 0.1)',
                border: '#fbbf24',
                hover: 'rgba(251, 191, 36, 0.2)',
                shadow: '0 2px 8px rgba(251, 191, 36, 0.3)'
            },
            COMPLETED: {
                bg: 'rgba(34, 197, 94, 0.1)',
                border: '#22c55e',
                hover: 'rgba(34, 197, 94, 0.2)',
                shadow: '0 2px 8px rgba(34, 197, 94, 0.3)'
            }
        };

        return statusColors[status] || statusColors.PENDING;
    };

    const statusStyle = getStatusStyles(row.original.status);

    return (
        <>
            <Button
                size="small"
                sx={{
                    background: `${statusStyle.bg} !important`,
                    border: `1px solid ${statusStyle.border} !important`,
                    borderRadius: '20px !important',
                    padding: '6px 16px !important',
                    transform: 'none !important',
                    color: statusStyle.border,
                    textTransform: "none",
                    fontWeight: 500,
                    fontFamily: 'var(--font-family)',
                    "&:hover": {
                        backgroundColor: `${statusStyle.hover} !important`,
                        transform: 'none !important',
                        boxShadow: `0 4px 12px ${statusStyle.shadow.split(' ').pop()} !important`,
                    },
                }}

                onClick={handleOpen}
            >
                {row.original.status}
            </Button>
        <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
            <MenuItem onClick={() => handleSelect("PENDING")}>Pending</MenuItem>
            <MenuItem onClick={() => handleSelect("PROCESSING")}>En Preparacion</MenuItem>
            <MenuItem onClick={() => handleSelect("COMPLETED")}>Hecho</MenuItem>
            <MenuItem onClick={() => handleSelect("CANCELED")}>Cancelado</MenuItem>
        </Menu>
        </>
    );
};