import { Box, Button, FormControl, InputLabel, MenuItem, Select, Typography } from "@mui/material";

import { CustomTextField } from "@/components/CustomTextField/CustomTextField.tsx";
import Icon from "@/components/Icon/Icon.tsx";

export const FinalButton = ({ handleOnClick, text }: any) => {
  return (
    <Button
      type="submit"
      variant="contained"
      color="primary"
      sx={{
        borderRadius: "5rem",
        padding: { xs: "0.625rem 1.5rem", sm: "0.75rem 2rem" },
        textTransform: "none",
        fontWeight: 600,
        fontSize: { xs: "0.875rem", sm: "1rem" },
        fontFamily: "var(--font-family)",
        width: "100%",
        boxSizing: "border-box",
      }}
      onClick={handleOnClick}
    >
      {text}
    </Button>
  );
};

export const ModalTitle = ({ title }: any) => {
  return (
    <Typography
      variant="h6"
      fontWeight={600}
      fontFamily={"var(--font-family)"}
      sx={{
        fontSize: { xs: "1.125rem", sm: "1.25rem" },
        paddingRight: { xs: "2.5rem", sm: 0 },
      }}
    >
      {title}
    </Typography>
  );
};

export const CloseButton = ({ setOpenModal, open }: any) => {
  return (
    <Button
      sx={{
        position: "absolute",
        top: { xs: "0.5rem", sm: "0.25rem" },
        right: { xs: "0.5rem", sm: "0.25rem" },
        minWidth: "2.5rem",
        zIndex: 1,
      }}
      onClick={() => setOpenModal(!open)}
    >
      <Icon customColor="var(--color-cream)" name="X" size={24} />
    </Button>
  );
};

export const FieldsInput = ({ fields }: any) => {
  return (
    <>
      {fields.map((field: any, index: number) => (
        <Box key={index} sx={{ width: "100%", boxSizing: "border-box" }}>
          <CustomTextField
            label={field.label}
            value={field.value}
            onChange={field.onChange}
            multiline={field.multiline}
            required={field.required}
            error={field.error}
            helperText=""
          />
        </Box>
      ))}
    </>
  );
};

export const TypeSelector = ({ productType, setProductType }: any) => {
  return (
    <FormControl fullWidth>
      <InputLabel id="product-type-label">Tipo</InputLabel>
      <Select
        labelId="product-type-label"
        value={productType}
        label="Tipo"
        onChange={(e) => setProductType(e.target.value as "READY" | "PREPARED")}
        sx={{
          borderRadius: "30px !important",
          "& .MuiOutlinedInput-notchedOutline": {
            borderRadius: "30px !important",
          },
        }}
      >
        <MenuItem value="READY">Listo</MenuItem>
        <MenuItem value="PREPARED">Elaborado</MenuItem>
      </Select>
    </FormControl>
  );
};
