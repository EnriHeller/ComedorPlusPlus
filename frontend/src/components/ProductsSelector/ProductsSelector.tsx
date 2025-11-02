import { Autocomplete, Box, Stack, TextField, Typography } from "@mui/material";
import { FC, useEffect, useState } from "react";

import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import {ProductsResponse} from "@/utils/interfaces/services.ts";
import {productsService} from "@/services/ProductService.ts";
import Icon from "@/components/Icon/Icon.tsx";

export interface SelectedProduct {
    product: ProductsResponse | null;
    quantity: string;
}

interface ProductsSelectorProps {
    selectedProducts: SelectedProduct[];
    setSelectedProducts: (products: SelectedProduct[]) => void;
}

export const ProductsSelector: FC<ProductsSelectorProps> = ({ selectedProducts, setSelectedProducts }) => {
    const [availableProducts, setAvailableProducts] = useState<ProductsResponse[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();

    useEffect(() => {
        const fetchIngredients = async () => {
            try {
                const token = await getToken();
                const res = await productsService.getProducts(token);
                const products = await handleResponse(res, (json) => json as ProductsResponse[]);
                setAvailableProducts(products);
            } catch (err) {
                console.error("Error cargando productos:", err);
            }
        };
        fetchIngredients();
    }, []);

    const handleAddProduct = () => {
        setSelectedProducts([...selectedProducts, { product: null, quantity: "" }]);
    };

    const handleRemoveProduct = (index: number) => {
        setSelectedProducts(selectedProducts.filter((_, i) => i !== index));
    };

    const handleProductChange = (index: number, product: ProductsResponse | null) => {
        const updated = [...selectedProducts];
        updated[index].product = product;
        setSelectedProducts(updated);
    };

    const handleQuantityChange = (index: number, quantity: string) => {
        const updated = [...selectedProducts];
        updated[index].quantity = quantity;
        setSelectedProducts(updated);
    };

    return (
        <Box sx={{ width: "100%" }}>
            <Typography
                sx={{
                    fontSize: "14px !important",
                    fontWeight: 600,
                    color: "#1f2937 !important",
                    marginBottom: "12px !important",
                    fontFamily: "var(--font-family) !important",
                }}
            >
                Productos
            </Typography>

            <Stack gap={1.5}>
                {selectedProducts.map((item, index) => (
                    <Box
                        key={index}
                        sx={{
                            display: "flex !important",
                            gap: 1,
                            alignItems: "center !important",
                            padding: "8px !important",
                            background: "rgba(156, 163, 175, 0.1) !important",
                            border: "1px solid #9ca3af !important",
                            borderRadius: "30px !important",
                        }}
                    >
                        <Autocomplete
                            options={availableProducts}
                            getOptionLabel={(option) => option.name}
                            value={item.product}
                            onChange={(_, newValue) => handleProductChange(index, newValue)}
                            renderInput={(params) => <TextField {...params} placeholder="Seleccionar producto" size="small" />}
                            sx={{
                                flex: 1,
                                "& .MuiOutlinedInput-root": {
                                    fontFamily: "var(--font-family) !important",
                                    borderRadius: "30px",
                                },
                            }}
                        />
                        <TextField
                            placeholder="Q"
                            size="small"
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(index, e.target.value)}
                            sx={{
                                width: "3rem !important",
                                "& .MuiOutlinedInput-root": {
                                    fontFamily: "var(--font-family) !important",
                                    borderRadius: "30px",
                                },
                            }}
                        />
                        <CustomIconButton
                            onClick={() => handleRemoveProduct(index)}
                            styles={{
                                color: "#ef4444 !important",
                                background: "transparent !important",
                                ":hover": {
                                    background: "rgba(239, 68, 68, 0.1) !important",
                                },
                            }}
                            iconName={"Trash"}
                        />
                    </Box>
                ))}

                <Box
                    onClick={handleAddProduct}
                    sx={{
                        display: "flex !important",
                        alignItems: "center !important",
                        justifyContent: "center !important",
                        gap: 1,
                        padding: "12px !important",
                        border: "2px dashed var(--color-neutral) !important",
                        borderRadius: "30px !important",
                        cursor: "pointer !important",
                        transition: "all 0.2s ease !important",
                        "&:hover": {
                            background: "rgba(156, 163, 175, 0.1) !important",
                        },
                    }}
                >
                    <Icon size={14} name="Plus" customColor="var(--color-neutral)" />
                    <Typography
                        sx={{
                            fontSize: "14px !important",
                            fontWeight: 500,
                            color: "var(--color-neutral) !important",
                            fontFamily: "var(--font-family) !important",
                        }}
                    >
                        Agregar producto
                    </Typography>
                </Box>
            </Stack>
        </Box>
    );
};
