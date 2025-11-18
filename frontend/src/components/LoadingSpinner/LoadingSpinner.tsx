import { CircularProgress, Stack, Typography } from "@mui/material";

const LoadingSpinner = ({ message = "Cargando..." }) => {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      height="100%"
      spacing={2}
      sx={{ padding: "2rem" }}
    >
      <CircularProgress size={60} />
      <Typography color="var(--color-accent)" fontSize={18}>
        {message}
      </Typography>
    </Stack>
  );
};

export default LoadingSpinner;
