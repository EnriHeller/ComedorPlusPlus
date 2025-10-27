import {FC, useState} from "react";
import {Button, Dialog, DialogContent, Stack, Typography} from "@mui/material";
import Icon from "@/components/Icon/Icon.tsx";
import {EditProductModalProps} from "@/utils/interfaces/components/ModalProps.ts";
import {CustomTextField} from "@/components/CustomTextField/CustomTextField.tsx";
import {useAccessTokenGetter} from "@/services/TokenContext.tsx";
import { ingredientsService } from "@/services/IngredientService";

export const EditIngredientModal: FC<EditProductModalProps> = ({ setOpenModal, open, id, onSuccess, showSnackbar }) => {
    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState("");
    const getToken = useAccessTokenGetter();

    const handleClose = () => {
        setName("");
        setQuantity("");
        setOpenModal(!open);
    }

    const handleOnClick = async () => {
        if (!id) {
            return;
        }
        try {
            const token = await getToken();
            const body: any = {};

            if (name) body.name = name;
            if (quantity) body.quantity = quantity;

            let res = await ingredientsService.editIngredient(token, id, body);
            if (!res.ok) {
                throw new Error("Error desconocido");
            }
            onSuccess?.()
            handleClose()
        } catch (e) {
            showSnackbar(
                'No se pudo editar el ingrediente',
                'error',
                'Por favor, verifique los datos e intente nuevamente más tarde.'
            );
            handleClose()
        }
    }

    return (
        <Dialog open={open} onClose={() => {handleClose()}}>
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
                <Button
                    sx={{ position: "absolute", top: "0.25rem", right: "0.25rem", minWidth: "2.5rem" }}
                    onClick={() => setOpenModal(!open)}
                >
                    <Icon customColor="var(--color-cream)" name="X" size={24} />
                </Button>

                <Stack
                    gap={2}
                    sx={{
                        overflowY: "auto",
                        paddingRight: "0.3rem",
                    }}
                >
                    <Typography variant="h6" fontWeight={600} fontFamily={"var(--font-family)"}>
                        Editar ingrediente
                    </Typography>

                    <CustomTextField label={"Nombre"} value={name} onChange={setName} multiline={false} required={false} />
                    <CustomTextField label={"Stock"} value={quantity} onChange={setQuantity} multiline={false} required={false}/>

                    <Button type="submit" variant="contained" color="primary" sx={{
                        borderRadius: '5rem',
                        padding: '0.75rem 2rem',
                        textTransform: 'none',
                        fontWeight: 600,
                        fontSize: '1rem',
                        fontFamily: 'var(--font-family)'
                    }}
                            onClick={handleOnClick}
                    >
                        Guardar cambios
                    </Button>
                </Stack>
            </DialogContent>
        </Dialog>
    );
};