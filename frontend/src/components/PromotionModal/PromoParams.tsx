import {ItemType, PromoType} from "@/utils/constants/mappings.ts";
import {Stack, TextField} from "@mui/material";
import {GeneralSelector} from "@/components/Selectors/GeneralSelector.tsx";
import {useEffect, useState} from "react";
import {ProductsResponse} from "@/utils/interfaces/services.ts";
import {useAccessTokenGetter, useHandleResponse} from "@/services/TokenContext.tsx";
import {itemsService} from "@/services/ItemsService.ts";

type PromoParamsProps = {
    promoType: PromoType;
    params: any;
    setParams: (p: any) => void;
};

const textFieldStyles = {
    "& .MuiOutlinedInput-root": {
        borderRadius: "30px",
    },
    "& .MuiInputBase-input": {
        fontFamily: "var(--font-family)",
    }
};

type Item = { itemId: string; name: string; itemType: ItemType }

export const PromoParams = ({ promoType, params, setParams }: PromoParamsProps) => {
    const [items, setItems] = useState<Item[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();

    const fetchData = async () => {
        try {
            const token = await getToken();
            const responseItems = await itemsService.getItems(token);
            const itemsData = await handleResponse(responseItems, (json) => (json as ProductsResponse[]));
            const mappedItems = (itemsData || []).map((i) => ({
                itemId: String(i.id),
                name: i.name,
                itemType: i.itemType === "PRODUCT" ? ItemType.PRODUCT : ItemType.COMBO
            }));
            setItems(mappedItems);
        } catch {
            // intentionally empty
        }
    };


    useEffect(() => {
        fetchData();
    }, []);

    switch (promoType) {
        case PromoType.NXM:
            return (
                <Stack gap={2}>
                    <TextField
                        label="Cantidad que llevás (N)"
                        value={params.N || ""}
                        onChange={(e) => {
                            const val = e.target.value;
                            if (/^\d*$/.test(val)) {
                                setParams({ ...params, N: val });
                            }
                        }}
                        sx={textFieldStyles}
                    />
                    <TextField
                        label="Cantidad que pagás (M)"
                        value={params.M || ""}
                        onChange={(e) => {
                            const val = e.target.value;
                            if (/^\d*$/.test(val)) {
                                setParams({ ...params, M: val });
                            }
                        }}
                        sx={textFieldStyles}
                    />
                </Stack>
            );

        case PromoType.DISCOUNT:
            return (
                <TextField
                    label="Porcentaje de descuento (%)"
                    value={params.percentage || ""}
                    onChange={(e) => {
                        const val = e.target.value;
                        if (/^\d*$/.test(val)) {
                            setParams({ ...params, percentage: val });
                        }
                    }}
                    sx={textFieldStyles}
                />
            );

        case PromoType.GIFT:
            return (
                <Stack gap={2}>
                    <GeneralSelector
                        value={params.productA || ""}
                        onChange={(val) => setParams({ ...params, productA: val })}
                        options={items.map((p) => ({ value: p.itemId, label: p.name }))}
                        label="Producto que compra (A)"
                    />
                    <GeneralSelector
                        value={params.productB || ""}
                        onChange={(val) => setParams({ ...params, productB: val })}
                        options={items.map((p) => ({ value: p.itemId, label: p.name }))}
                        label="Producto de regalo (B)"
                    />
                </Stack>
            );

        default:
            return null;
    }
};