import { Box, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { FC, useEffect, useState } from "react";

import { CloseButton, ModalTitle } from "@/components/CustomModal/Utils.tsx";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { IngredientsProdModalProps } from "@/utils/interfaces/components/ModalProps.ts";
import {combosService} from "@/services/CombosService.ts";
import {ComboProductsResponse} from "@/utils/interfaces/services.ts";

export const ComboProdModal: FC<IngredientsProdModalProps> = ({ setOpenModal, open, id, setSelectedProduct }) => {
    const [data, setData] = useState<ComboProductsResponse[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();

    const handleClose = () => {
        setData([]);
        setSelectedProduct(undefined);
        setOpenModal(!open);
    };

    const fetchProducts = async () => {
        if (id === undefined) {
            return;
        }
        try {
            const token = await getToken();
            const res = await combosService.getProductsOf(token, id);
            const ingr = await handleResponse(res, (json) => json as ComboProductsResponse[]);
            setData(ingr);
        } catch (err) {
            setData([]);
        }
    };

    useEffect(() => {
        if (open && id) {
            fetchProducts();
        }
    }, [id, open]);

    return (
        <Dialog
            open={open}
            onClose={() => handleClose()}
            sx={{
                "& .MuiDialog-paper": {
                    width: { xs: "calc(100vw - 4rem)", sm: "25rem" },
                    maxWidth: { xs: "calc(100vw - 4rem)", sm: "25rem" },
                    margin: { xs: "1rem", sm: "2rem" },
                    boxSizing: "border-box",
                },
            }}
        >
            <DialogContent
                sx={{
                    padding: { xs: "0.75rem", sm: "1.5rem" },
                    position: "relative",
                    width: "100%",
                    height: "auto",
                    maxHeight: { xs: "calc(100vh - 4rem)", sm: "30rem" },
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    boxSizing: "border-box",
                    overflowX: "hidden",
                }}
            >
                <CloseButton setOpenModal={setOpenModal} open={open} />
                <Stack
                    gap={2}
                    sx={{
                        overflowY: "auto",
                        overflowX: "hidden",
                        paddingRight: { xs: "0.25rem", sm: "0.3rem" },
                        width: "100%",
                        boxSizing: "border-box",
                        "& > *": {
                            maxWidth: "100%",
                            boxSizing: "border-box",
                        },
                    }}
                >
                    <ModalTitle title={`Ver Productos`} />
                    {data.length > 0 ? (
                        <Stack gap={1.5}>
                            {data.map((product: any) => (
                                <Box
                                    key={product.productId}
                                    sx={{
                                        display: "flex !important",
                                        alignItems: "center !important",
                                        justifyContent: "space-between !important",
                                        padding: "12px 16px !important",
                                        background: "rgba(156, 163, 175, 0.1) !important",
                                        border: "1px solid #9ca3af !important",
                                        borderRadius: "30px !important",
                                        transition: "all 0.2s ease !important",
                                        "&:hover": {
                                            background: "rgba(156, 163, 175, 0.2) !important",
                                            transform: "translateX(4px) !important",
                                        },
                                    }}
                                >
                                    <Box sx={{ display: "flex !important", alignItems: "center !important", gap: 2 }}>
                                        <Typography
                                            sx={{
                                                fontSize: "12px !important",
                                                fontWeight: 600,
                                                color: "#9ca3af !important",
                                                fontFamily: "var(--font-family) !important",
                                                minWidth: "30px !important",
                                            }}
                                        >
                                            ID: {product.productId}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontSize: "14px !important",
                                                fontWeight: 500,
                                                color: "#1f2937 !important",
                                                fontFamily: "var(--font-family) !important",
                                            }}
                                        >
                                            {product.productName}
                                        </Typography>
                                    </Box>
                                    <Typography
                                        sx={{
                                            fontSize: "14px !important",
                                            fontWeight: 600,
                                            color: "#1f2937 !important",
                                            fontFamily: "var(--font-family) !important",
                                        }}
                                    >
                                        Cantidad: {product.quantity}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>
                    ) : (
                        <Box
                            sx={{
                                textAlign: "center !important",
                                padding: "2rem !important",
                                color: "#9ca3af !important",
                                fontStyle: "italic !important",
                            }}
                        >
                            <Typography sx={{ fontFamily: "var(--font-family) !important" }}>
                                No hay productos para mostrar
                            </Typography>
                        </Box>
                    )}
                </Stack>
            </DialogContent>
        </Dialog>
    );
};