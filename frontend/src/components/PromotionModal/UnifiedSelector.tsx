import { FormControl, InputLabel, ListSubheader, MenuItem, Select } from "@mui/material";
import { ItemType } from "@/utils/constants/mappings.ts";
import { ProductsResponse, TagResponse } from "@/utils/interfaces/services.ts";
import { tagsService } from "@/services/tagsService.ts";
import { useEffect, useState } from "react";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { itemsService } from "@/services/ItemsService.ts";

type UnifiedSelectorProps = {
    label: string;
    value: { itemId: string; itemType: ItemType } | null;
    onChange: (val: { itemId: string; itemType: ItemType }) => void;
};

export const UnifiedSelector = ({ label, value, onChange }: UnifiedSelectorProps) => {
    const [categories, setCategories] = useState<TagResponse[]>([]);
    const [items, setItems] = useState<ProductsResponse[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();

    const fetchData = async () => {
        try {
            const token = await getToken();

            const responseTags = await tagsService.getTags(token);
            const tags = await handleResponse(responseTags, (json) =>
                (json as TagResponse[]).map((t) => ({ ...t, type: ItemType.TAG }))
            );
            setCategories(tags);

            const responseItems = await itemsService.getItems(token);
            const itemsData = await handleResponse(responseItems, (json) => (json as ProductsResponse[]));
            setItems(itemsData);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Siempre string para que MUI matchee bien
    const internalValue = value ? String(value.itemId) : "";

    // Normalizamos items
    const mappedItems = items.map((i) => ({
        id: String(i.id),
        name: i.name,
        type: i.itemType === "PRODUCT" ? ItemType.PRODUCT : ItemType.COMBO
    }));

    // Normalizamos categorias
    const mappedCategories = categories.map((c) => ({
        id: String(c.id),
        name: c.name,
        type: ItemType.TAG
    }));

    const allOptions = [...mappedItems, ...mappedCategories];

    // Mapeo para lookup
    const allMap = new Map<string, { id: string; name: string; type: ItemType }>();
    allOptions.forEach((i) => allMap.set(i.id, i));

    const handleChange = (selectedId: string) => {
        const found = allMap.get(selectedId);
        if (found) {
            onChange({
                itemId: found.id,
                itemType: found.type
            });
        }
    };

    return (
        <FormControl
            fullWidth
            sx={{
                minWidth: { xs: "100%", sm: "300px" },
                "& .MuiOutlinedInput-root": {
                    borderRadius: "30px",
                }
            }}
        >
            <InputLabel>{label}</InputLabel>
            <Select
                label={label}
                value={internalValue}
                onChange={(e) => handleChange(String(e.target.value))}
                renderValue={(selectedId) => {
                    const found = allMap.get(String(selectedId));
                    return found ? found.name : "";
                }}
                sx={{
                    borderRadius: "30px",
                    "& .MuiSelect-select": { padding: "12px" }
                }}
            >
                <ListSubheader>Items</ListSubheader>
                {mappedItems.map((i) => (
                    <MenuItem key={i.id} value={i.id}>
                        🛒 {i.name}
                    </MenuItem>
                ))}

                <ListSubheader>Categorías</ListSubheader>
                {mappedCategories.map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                        📁 {c.name}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
};