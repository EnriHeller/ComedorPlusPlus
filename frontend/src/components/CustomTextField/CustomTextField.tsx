import {FC} from "react";
import {TextField} from "@mui/material";
import {CustomTextFieldProps} from "@/utils/interfaces/components/components.ts";

export const CustomTextField: FC<CustomTextFieldProps> = ({label, value, onChange, multiline, required}) => {
    return(
        <TextField
            label={label}
            variant="outlined"
            fullWidth
            value={value}
            multiline={multiline}
            sx={{
                '& .MuiOutlinedInput-root': {
                    borderRadius: '5rem',
                },
                '& .MuiOutlinedInput-input': {
                    fontFamily: 'var(--font-family)',
                },
                '& .MuiInputLabel-root': {
                    fontFamily: 'var(--font-family)',
                },
            }}
            onChange={(e) => onChange(e.target.value)}
            required={required}
        />
    );
}