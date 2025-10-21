import {FC, useState} from "react";
import {Button, Dialog, DialogContent, Stack, Typography} from "@mui/material";
import Icon from "@/components/Icon/Icon.tsx";
import {CustomModalProps} from "@/utils/interfaces/components/ModalProps.ts";
import {CustomTextField} from "@/components/CustomTextField/CustomTextField.tsx";
import {useAccessTokenGetter} from "@/services/TokenContext.tsx";
import { ingredientsService } from "@/services/IngredientService";

export const CreateIngredientModal: FC<CustomModalProps> = ({ setOpenModal, open }) => {
    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState("");
    const getToken = useAccessTokenGetter();

    const handleOnClick = async () => {
        try {
            const token = await getToken();
            const ingredient = {
                id: "123",
                name: name,
                quantity: Number(quantity),
            }
            await ingredientsService.createIngredient(token, ingredient)

        } catch (e) {
            //
        }
    }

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

                    <CustomTextField label={"Nombre"} value={name} onChange={setName} multiline={false} required={true} />
                    <CustomTextField label={"Stock"} value={quantity} onChange={setQuantity} multiline={false} required={true}/>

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
                        Crear Producto
                    </Button>
                </Stack>

            </DialogContent>
        </Dialog>
    );
};