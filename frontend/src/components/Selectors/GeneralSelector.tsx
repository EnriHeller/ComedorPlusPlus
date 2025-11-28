import { Button, FormControl, InputLabel, MenuItem, Select, Stack, TextField } from "@mui/material";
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
  onCreateOption?: (newValue: string) => Promise<void>;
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

  const handleCreate = async () => {
    if (!newValue.trim()) return;
    await onCreateOption?.(newValue.trim());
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
        <Stack direction="row" gap={1} alignItems="center">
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
            fullWidth
            sx={{
              borderRadius: "30px !important",
              "& .MuiOutlinedInput-root": {
                borderRadius: "30px !important",
              },
            }}
          />
          <Button
            variant="contained"
            onClick={handleCreate}
            disabled={!newValue.trim()}
            sx={{
              minWidth: "100px",
              borderRadius: "30px",
              textTransform: "none",
              color: "white",
              "&.Mui-disabled": {
                color: "white",
              },
            }}
          >
            Crear
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
