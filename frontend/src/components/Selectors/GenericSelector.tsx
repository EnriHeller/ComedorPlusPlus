import { Autocomplete, Box, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import Icon from "@/components/Icon/Icon.tsx";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { GenericSelectorProps } from "@/utils/interfaces/components/components.ts";

export function GenericSelector<T extends { name: string }>({
  title,
  placeholder,
  selectedItems,
  setSelectedItems,
  service,
}: GenericSelectorProps<T>) {
  const [options, setOptions] = useState<T[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();

  const fetchOptions = async () => {
    try {
      const token = await getToken();
      const res = await service(token);
      const data = await handleResponse(res, (json) => json as T[]);
      setOptions(data);
    } catch (e) {
      console.log("error", e);
    }
  };

  useEffect(() => {
    fetchOptions();
  }, []);

  const handleAdd = () => {
    setSelectedItems([...selectedItems, { item: null, quantity: "" }]);
  };

  const handleRemove = (index: number) => {
    setSelectedItems(selectedItems.filter((_, i) => i !== index));
  };

  const handleItemChange = (index: number, newItem: T | null) => {
    const updated = [...selectedItems];
    updated[index].item = newItem;
    setSelectedItems(updated);
  };

  const handleQuantityChange = (index: number, quantity: string) => {
    const updated = [...selectedItems];
    updated[index].quantity = quantity;
    setSelectedItems(updated);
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
        {title}
      </Typography>

      <Stack gap={1.5}>
        {selectedItems.map((item, index) => (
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
              options={options}
              getOptionLabel={(option) => option.name}
              value={item.item as any}
              onChange={(_, newValue) => handleItemChange(index, newValue)}
              renderInput={(params) => <TextField {...params} placeholder={placeholder} size="small" />}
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
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) handleQuantityChange(index, value);
              }}
              sx={{
                width: "3rem !important",
                "& .MuiOutlinedInput-root": {
                  fontFamily: "var(--font-family) !important",
                  borderRadius: "30px",
                },
              }}
            />
            <CustomIconButton
              onClick={() => handleRemove(index)}
              styles={{
                color: "#ef4444 !important",
                background: "transparent !important",
                ":hover": { background: "rgba(239, 68, 68, 0.1) !important" },
              }}
              iconName="Trash"
            />
          </Box>
        ))}

        <Box
          onClick={handleAdd}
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
            "&:hover": { background: "rgba(156, 163, 175, 0.1) !important" },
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
            Agregar {title.toLowerCase().slice(0, -1)}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}
