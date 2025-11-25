import { TextField } from "@mui/material";
import { FC } from "react";

import { CustomTextFieldProps } from "@/utils/interfaces/components/components.ts";

export const CustomTextField: FC<CustomTextFieldProps> = ({
  label,
  value,
  onChange,
  multiline,
  required,
  error,
  helperText,
}) => {
  return (
    <TextField
      label={label}
      variant="outlined"
      fullWidth
      value={value}
      multiline={multiline}
      required={required}
      error={error}
      helperText={helperText}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "5rem",
          "&.Mui-error": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#d32f2f",
            },
          },
        },
        "& .MuiOutlinedInput-input": {
          fontFamily: "var(--font-family)",
        },
        "& .MuiInputLabel-root": {
          fontFamily: "var(--font-family)",
        },
        "& .MuiFormHelperText-root": {
          fontFamily: "var(--font-family)",
          marginLeft: 0,
          marginTop: "4px",
        },
      }}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
