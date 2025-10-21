import {FC, useState} from "react";
import {Button, Dialog, DialogContent, Stack, Typography} from "@mui/material";
import Icon from "@/components/Icon/Icon.tsx";
import {CustomModalProps} from "@/utils/interfaces/components/ModalProps.ts";
import {CustomTextField} from "@/components/CustomTextField/CustomTextField.tsx";
import {productsService} from "@/services/ProductService.ts";
import {useAccessTokenGetter} from "@/services/TokenContext.tsx";

export const CreateProductModal: FC<CustomModalProps> = ({ setOpenModal, open, id }) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const getToken = useAccessTokenGetter();

    const handleOnClick = async () => {
        try {
            const token = await getToken();
            const product: any = {};
            if (name) product.name = name;
            if (description) product.description = description;
            if (price) product.price = price;
            id ? await productsService.editProduct(token, id, product) : await productsService.createProduct(token, product)
            setName("");
            setDescription("");
            setPrice("");
            setOpenModal(false);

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
                    <Typography variant="h6" fontWeight={600} fontFamily={'var(--font-family)'}>
                        {id ? "Editar producto" : "Crear nuevo producto"}
                    </Typography>

                    <CustomTextField label={"Nombre"} value={name} onChange={setName} multiline={false} required={id ? false : true} />
                    <CustomTextField label={"Precio"} value={price} onChange={setPrice} multiline={false} required={ id ? false : true}/>
                    <CustomTextField label={"Descripción"} value={description} onChange={setDescription} multiline={true} required={false}/>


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
                        {id ? "Guardar cambios" : "Crear producto"}
                    </Button>
                </Stack>

            </DialogContent>
        </Dialog>
    );
};