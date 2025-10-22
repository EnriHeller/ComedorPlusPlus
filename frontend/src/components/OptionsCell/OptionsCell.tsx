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

    return (
        <>
        <Button
            size="small"
        sx={{
            color: "white",
            borderColor: "white",
            textTransform: "none",
            "&:hover": {
            color: "white",
            borderColor: "white",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            },
        }}
            
            onClick={handleOpen}
        >
            {row.original.status}
        </ Button>
        <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
            <MenuItem onClick={() => handleSelect("PENDING")}>Pending</MenuItem>
            <MenuItem onClick={() => handleSelect("PROCESSING")}>En Preparacion</MenuItem>
            <MenuItem onClick={() => handleSelect("COMPLETED")}>Hecho</MenuItem>
            <MenuItem onClick={() => handleSelect("CANCELED")}>Cancelado</MenuItem>
        </Menu>
        </>
    );
};