import { Menu, MenuItem } from "@mui/material";
import { useState } from "react";
import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import {IconName} from "@/utils/interfaces/components/icons.ts";

export const ActionsCell = ({ row, handleDelete, setSelectedProduct, setOpenEModal, openEModal, setOpenAModal, openAModal, aggProducts }: any) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setSelectedProduct(row.original);
        setAnchorEl(event.currentTarget);
    };

    const handleEdit = () => {
        setOpenEModal(!openEModal);
        handleClose();
    };

    const handleRemove = () => {
        handleDelete();
        handleClose();
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleAddProduct = () => {
        setOpenAModal(!openAModal);
    }

    return (
        <>
            <CustomIconButton iconName={"Dots" as IconName} iconColor={'var(--color-light)'} onClick={handleClick} />
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            >
                {setOpenEModal && <MenuItem onClick={handleEdit}>Editar</MenuItem>}
                <MenuItem onClick={handleRemove}>Eliminar</MenuItem>
                { aggProducts && (<MenuItem onClick={handleAddProduct}>Agregar producto</MenuItem>)}
            </Menu>
        </>
    );
};
