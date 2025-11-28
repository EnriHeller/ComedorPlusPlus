import { FormControl, InputLabel, ListSubheader, MenuItem, Select } from "@mui/material";
import { useEffect, useState } from "react";

import { itemsService } from "@/services/ItemsService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { tagsService } from "@/services/tagsService.ts";
import { ItemType } from "@/utils/constants/mappings.ts";
import type { ProductsResponse, TagResponse } from "@/utils/interfaces/services";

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
        (json as TagResponse[]).map((t) => ({ ...t, type: ItemType.TAG })),
      );
      setCategories(tags);

      const responseItems = await itemsService.getItems(token);
      const itemsData = await handleResponse(responseItems, (json) => json as ProductsResponse[]);
      setItems(itemsData);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const internalValue = value ? `${value.itemType}-${value.itemId}` : "";

  const mappedItems = items.map((i) => ({
    id: String(i.id),
    name: i.name,
    type: i.itemType === "PRODUCT" ? ItemType.PRODUCT : ItemType.COMBO,
    uniqueKey: `${i.itemType === "PRODUCT" ? ItemType.PRODUCT : ItemType.COMBO}-${i.id}`,
  }));

  const mappedCategories = categories.map((c) => ({
    id: String(c.id),
    name: c.name,
    type: ItemType.TAG,
    uniqueKey: `${ItemType.TAG}-${c.id}`,
  }));

  const allOptions = [...mappedItems, ...mappedCategories];

  const allMap = new Map<string, { id: string; name: string; type: ItemType; uniqueKey: string }>();
  allOptions.forEach((i) => allMap.set(i.uniqueKey, i));

  const handleChange = (selectedKey: string) => {
    const found = allMap.get(selectedKey);
    if (found) {
      onChange({
        itemId: found.id,
        itemType: found.type,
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
        },
      }}
    >
      <InputLabel>{label}</InputLabel>
      <Select
        label={label}
        value={internalValue}
        onChange={(e) => handleChange(String(e.target.value))}
        renderValue={(selectedKey) => {
          const found = allMap.get(String(selectedKey));
          return found ? found.name : "";
        }}
        sx={{
          borderRadius: "30px",
          "& .MuiSelect-select": { padding: "12px" },
        }}
      >
        <ListSubheader>Items</ListSubheader>
        {mappedItems.map((i) => (
          <MenuItem key={i.uniqueKey} value={i.uniqueKey}>
            🛒 {i.name}
          </MenuItem>
        ))}

        <ListSubheader>Categorías</ListSubheader>
        {mappedCategories.map((c) => (
          <MenuItem key={c.uniqueKey} value={c.uniqueKey}>
            📁 {c.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
