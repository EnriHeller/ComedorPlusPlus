import { Stack, TextField } from "@mui/material";
import {useCallback, useEffect, useState} from "react";

import { GeneralSelector } from "@/components/Selectors/GeneralSelector.tsx";
import { itemsService } from "@/services/ItemsService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { ItemType, PromoType } from "@/utils/constants/mappings.ts";
import { ProductsResponse } from "@/utils/interfaces/services.ts";

type PromoParamsProps = {
  promoType: PromoType;
  params: any;
  setParams: (p: any) => void;
  setIsValid?: (valid: boolean) => void;
};

const textFieldStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "30px",
  },
  "& .MuiInputBase-input": {
    fontFamily: "var(--font-family)",
  },
};

type Item = { itemId: string; name: string; itemType: ItemType };

export const PromoParams = ({ promoType, params, setParams, setIsValid }: PromoParamsProps) => {
    const [items, setItems] = useState<Item[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();

    const fetchData = useCallback(async () => {
        try {
            const token = await getToken();
            const responseItems = await itemsService.getItems(token);
            const itemsData = await handleResponse(responseItems, (json) => json as ProductsResponse[]);
            const mappedItems = (itemsData || []).map((i) => ({
                itemId: String(i.id),
                name: i.name,
                itemType: i.itemType === "PRODUCT" ? ItemType.PRODUCT : ItemType.COMBO,
            }));
            setItems(mappedItems);
        } catch {
            // intentionally empty
        }
    }, [getToken, handleResponse]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    switch (promoType) {
        case PromoType.NXM: {
            const numericN = Number(params.N);
            const numericM = Number(params.M);

            const errorN = (params.N !== "" && numericN <= 0) || (params.M !== "" && numericN <= numericM);
            const errorM = (params.M !== "" && numericM <= 0) || (params.N !== "" && numericN <= numericM);

            if (setIsValid) setIsValid(!(errorN || errorM));

            return (
                <Stack gap={2}>
                    <TextField
                        label="Cantidad que llevás (N)"
                        value={params.N || ""}
                        onChange={(e) => {
                            const val = e.target.value;
                            if (/^\d*$/.test(val)) setParams({ ...params, N: val });
                        }}
                        error={errorN}
                        helperText={errorN ? (numericN <= 0 ? "N debe ser mayor a 0" : "N debe ser mayor que M") : ""}
                        sx={textFieldStyles}
                    />
                    <TextField
                        label="Cantidad que pagás (M)"
                        value={params.M || ""}
                        onChange={(e) => {
                            const val = e.target.value;
                            if (/^\d*$/.test(val)) setParams({ ...params, M: val });
                        }}
                        error={errorM}
                        helperText={errorM ? (numericM <= 0 ? "M debe ser mayor a 0" : "M debe ser menor que N") : ""}
                        sx={textFieldStyles}
                    />
                </Stack>
            );
        }

        case PromoType.DISCOUNT: {
            const numericP = Number(params.percentage);
            const errorP = params.percentage !== "" && (isNaN(numericP) || numericP <= 0 || numericP > 100);

            if (setIsValid) setIsValid(!errorP);

            return (
                <TextField
                    label="Porcentaje de descuento (%)"
                    value={params.percentage || ""}
                    onChange={(e) => {
                        const val = e.target.value;
                        if (/^\d*$/.test(val)) setParams({ ...params, percentage: val });
                    }}
                    error={errorP}
                    helperText={
                        errorP
                            ? numericP <= 0
                                ? "El descuento no puede ser negativo"
                                : numericP > 100
                                    ? "El descuento no puede ser mayor a 100%"
                                    : "Valor inválido"
                            : ""
                    }
                    sx={textFieldStyles}
                />
            );
        }

        case PromoType.GIFT: {
            return (
                <Stack gap={2}>
                    <GeneralSelector
                        value={params.A?.itemId || ""}
                        onChange={(val) => {
                            const selectedItem = items.find((i) => i.itemId === val);
                            setParams({ ...params, A: selectedItem });
                        }}
                        options={items.map((p) => ({ value: p.itemId, label: p.name }))}
                        label="Producto que compra (A)"
                    />
                    <GeneralSelector
                        value={params.B?.itemId || ""}
                        onChange={(val) => {
                            const selectedItem = items.find((i) => i.itemId === val);
                            setParams({ ...params, B: selectedItem });
                        }}
                        options={items.map((p) => ({ value: p.itemId, label: p.name }))}
                        label="Producto de regalo (B)"
                    />
                </Stack>
            );
        }

        case PromoType.ORDER_TOTAL_DISCOUNT: {
            const numericMin = Number(params.minAmount);
            const numericPerc = Number(params.percentage);

            const errorMin = params.minAmount !== "" && (isNaN(numericMin) || numericMin <= 0);
            const errorPerc = params.percentage !== "" && (isNaN(numericPerc) || numericPerc <= 0 || numericPerc > 100);

            if (setIsValid) setIsValid(!(errorMin || errorPerc));

            return (
                <Stack gap={2}>
                    <TextField
                        label="Monto mínimo ($)"
                        value={params.minAmount || ""}
                        onChange={(e) => {
                            const val = e.target.value;
                            if (/^\d*$/.test(val)) setParams({ ...params, minAmount: val });
                        }}
                        error={errorMin}
                        helperText={errorMin ? (numericMin <= 0 ? "El monto mínimo debe ser mayor a 0" : "Valor inválido") : ""}
                        sx={textFieldStyles}
                    />
                    <TextField
                        label="Porcentaje de descuento (%)"
                        value={params.percentage || ""}
                        onChange={(e) => {
                            const val = e.target.value;
                            if (/^\d*$/.test(val)) setParams({ ...params, percentage: val });
                        }}
                        error={errorPerc}
                        helperText={
                            errorPerc
                                ? numericPerc <= 0
                                    ? "El descuento no puede ser negativo"
                                    : numericPerc > 100
                                        ? "El descuento no puede ser mayor a 100%"
                                        : "Valor inválido"
                                : ""
                        }
                        sx={textFieldStyles}
                    />
                </Stack>
            );
        }

        default:
            return null;
    }
};