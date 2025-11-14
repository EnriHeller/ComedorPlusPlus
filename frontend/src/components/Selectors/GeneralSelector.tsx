import { FormControl, InputLabel, MenuItem, Select, TextField, Stack } from "@mui/material";
import { useState } from "react";

type Option<T> = {
    value: T;
    label: string;
};

type GeneralSelectorProps<T> = {
    value: T;
    onChange: (val: T) => void;
    options: Option<T>[];
    label?: string;
    withCreation?: boolean;
    onCreateOption?: (newValue: string) => void;
};

export function GeneralSelector<T extends string | number>({
                                                               value,
                                                               onChange,
                                                               options,
                                                               label = "Tipo",
                                                               withCreation = false,
                                                               onCreateOption,
                                                           }: GeneralSelectorProps<T>) {
    const [newValue, setNewValue] = useState("");

    const handleCreate = () => {
        if (!newValue.trim()) return;
        onCreateOption?.(newValue.trim());
        setNewValue("");
    };

    return (
        <Stack gap={1}>
            <FormControl fullWidth>
                <InputLabel id="selector-label">{label}</InputLabel>
                <Select
                    labelId="selector-label"
                    value={value}
                    label={label}
                    onChange={(e) => onChange(e.target.value as T)}
                    sx={{
                        borderRadius: "30px !important",
                        "& .MuiOutlinedInput-notchedOutline": {
                            borderRadius: "30px !important",
                        },
                    }}
                >
                    {options.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                            {opt.label}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            {withCreation && (
                <TextField
                    label="Crear nuevo"
                    placeholder="Escribir nuevo valor..."
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            handleCreate();
                        }
                    }}
                    sx={{
                        borderRadius: "30px !important",
                        "& .MuiOutlinedInput-root": {
                            borderRadius: "30px !important",
                        },
                    }}
                />
            )}
        </Stack>
    );
}