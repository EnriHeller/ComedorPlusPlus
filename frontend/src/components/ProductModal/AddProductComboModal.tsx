import { Button, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { FC, useState } from "react";

import { CustomTextField } from "@/components/CustomTextField/CustomTextField.tsx";
import Icon from "@/components/Icon/Icon.tsx";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { combosService } from "@/services/CombosService.ts";
import { EditProductModalProps } from "@/utils/interfaces/components/ModalProps.ts";

export const AddProductComboModal: FC<EditProductModalProps> = ({ setOpenModal, open, onSuccess, id, showSnackbar }) => {
    const [productIds, setProductIds] = useState<string[]>([""]);
    const getToken = useAccessTokenGetter();

    const handleClose = () => {
        setProductIds([""]);
        setOpenModal(!open);
    }

    const handleAddField = () => {
        setProductIds([...productIds, ""]);
    };

    const handleChangeField = (index: number, value: string) => {
        const updated = [...productIds];
        updated[index] = value;
        setProductIds(updated);
    };

    const handleRemoveField = (index: number) => {
        setProductIds(productIds.filter((_, i) => i !== index));
    };

    const handleOnClick = async () => {
        if (!id) return;

        try {
            const token = await getToken();

            let res;
            for (const pid of productIds) {
                if (!pid) continue;
                res =  await combosService.addProduct(token, pid, id);
                if (!res.ok) {
                    throw new Error("Error desconocido");
                }
            }

            onSuccess?.();
            handleClose();
        } catch (e) {
            showSnackbar(
                'No se pudo agregar productos al combo',
                'error',
                'Por favor, verifique los datos e intente nuevamente más tarde.'
            );
            handleClose();
        }
    };

    return (
        <Dialog
            open={open}
            onClose={() => handleClose()}
        >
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
                    gap: 2,
                }}
            >
                <Button
                    sx={{ position: "absolute", top: "0.25rem", right: "0.25rem", minWidth: "2.5rem" }}
                    onClick={() => setOpenModal(!open)}
                >
                    <Icon customColor="var(--color-cream)" name="X" size={24} />
                </Button>

                <Stack gap={2} sx={{ overflowY: "auto", paddingRight: "0.3rem" }}>
                    <Typography variant="h6" fontWeight={600} fontFamily={"var(--font-family)"}>
                        Agregar productos
                    </Typography>

                    {productIds.map((pid, index) => (
                        <Stack key={index} direction="row" alignItems="center" gap={1}>
                            <CustomTextField
                                label={`Id del producto ${index + 1}`}
                                value={pid}
                                onChange={(value) => handleChangeField(index, value)}
                                multiline={false}
                                required
                            />
                            {productIds.length > 1 && (
                                <Button
                                    onClick={() => handleRemoveField(index)}
                                    sx={{ minWidth: "2rem", minHeight: '2rem', padding: 0 }}
                                >
                                    <Icon name="X" customColor={'var(--color-cream)'} size={18} />
                                </Button>
                            )}
                        </Stack>
                    ))}

                    <Button
                        onClick={handleAddField}
                        sx={{ alignSelf: "flex-start", mt: 1, borderRadius: "5rem",
                            padding: "0.5rem 0.5rem",
                            textTransform: "none",
                            fontWeight: 600,
                            fontSize: "1rem",
                            fontFamily: "var(--font-family)",}}
                    >
                        <Icon name="Plus" customColor={'var(--color-cream)'} size={18} />
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        sx={{
                            borderRadius: "5rem",
                            padding: "0.75rem 2rem",
                            textTransform: "none",
                            fontWeight: 600,
                            fontSize: "1rem",
                            fontFamily: "var(--font-family)",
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