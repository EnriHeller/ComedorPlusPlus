import { Backdrop } from "@mui/material";
import LoadingSpinner from "./LoadingSpinner";

interface LoadingOverlayProps {
  open: boolean;
  message?: string;
}

const LoadingOverlay = ({ open, message = "Cargando..." }: LoadingOverlayProps) => {
  return (
    <Backdrop
      open={open}
      sx={{
        color: "#fff",
        zIndex: 2000,
        backdropFilter: "blur(3px)",
      }}
    >
      <LoadingSpinner message={message} />
    </Backdrop>
  );
};

export default LoadingOverlay;
