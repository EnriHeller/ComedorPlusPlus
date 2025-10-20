import {FC, useState} from "react";
import {Button, Dialog, DialogContent, Stack, TextField, Typography} from "@mui/material";
import Icon from "@/components/Icon/Icon.tsx";
import {CustomModalProps} from "@/utils/interfaces/components/ModalProps.ts";

export const CreateProductModal: FC<CustomModalProps> = ({ setOpenModal, open }) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");

    return (
        <Dialog open={open} onClose={() => {setOpenModal(false);}}>
            <DialogContent
                sx={{
                    padding: "1.5rem",
                    position: "relative",
                    width: "25rem",
                    maxWidth: "25rem",
                    height: "auto",
                    maxHeight: "30rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2
                }}
            >
                {/* BOTÓN CERRAR */}
                <Button
                    sx={{ position: "absolute", top: "0.25rem", right: "0.25rem", minWidth: "2.5rem" }}
                    onClick={() => setOpenModal(false)}
                >
                    <Icon customColor="var(--color-cream)" name="X" size={24} />
                </Button>

                {/* CONTENIDO SCROLLEABLE */}
                <Stack
                    gap={2}
                    sx={{
                        overflowY: "auto",
                        paddingRight: "0.3rem",
                    }}
                >
                    <Typography variant="h6">Crear nuevo producto</Typography>

                    <TextField
                        label="Nombre"
                        variant="outlined"
                        fullWidth
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <TextField
                        label="Descripción"
                        variant="outlined"
                        fullWidth
                        multiline
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <TextField
                        label="Precio"
                        variant="outlined"
                        fullWidth
                        type="number"
                        inputProps={{ min: 0, step: 0.01 }}
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />

                    <Button type="submit" variant="contained" color="primary">
                        Crear Producto
                    </Button>
                </Stack>

            </DialogContent>
        </Dialog>
    );
};