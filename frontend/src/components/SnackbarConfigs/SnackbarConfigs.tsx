import { AlertTitle } from "@mui/material";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import React from "react";

import { SnackbarProps } from "@/utils/interfaces/components/SnackbarProps.ts";
import Icon from "@/components/Icon/Icon.tsx";

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
  return <MuiAlert ref={ref} elevation={6} variant="filled" {...props} />;
});

const CustomSnackbar: React.FC<SnackbarProps> = ({
  open,
  message,
  description,
  type,
  vertical = "bottom",
  horizontal = "left",
  onClose,
}) => {
  const alertPropsSuccess: AlertProps = {
    severity: "success",
    sx: {
      backgroundColor: "#ECFDF7",
      color: "#065F42",
      minWidth: "75vw",
      fontFamily: "var(--font-family)",
    },
  };
  const alertPropsError: AlertProps = {
    severity: "error",
    sx: {
      backgroundColor: "#FFF0F0",
      color: "#AF0B05",
      minWidth: "75vw",
      fontFamily: "var(--font-family)",
    },
  };
  const alertPropsInfo: AlertProps = {
    severity: "warning",
    sx: {
      backgroundColor: "#404040",
      color: "#fff",
      borderLeft: "10px solid #DB7805",
      minWidth: "75vw",
    },
  };
  const alertPropsInfoBlue: AlertProps = {
    severity: "warning",
    sx: {
      backgroundColor: "#EDF8FF",
      color: "#084EC5",
      minWidth: "75vw",
    },
  };
  const handleClose = () => {
    onClose();
  };

  let alertProps;

  if (type === "error") {
    alertProps = alertPropsError;
  } else if (type === "success") {
    alertProps = alertPropsSuccess;
  } else if (type === "warning") {
    alertProps = alertPropsInfo;
  } else if (type === "info") {
    alertProps = alertPropsInfoBlue;
  }

  let alertIcon;

  if (type === "error") {
    alertIcon = <Icon customColor="#FC0E06" name="XCircle" size={20} />;
  } else if (type === "success") {
    alertIcon = <Icon customColor="#34D39E" name="CheckCircle" size={20} />;
  } else if (type === "warning") {
    alertIcon = <Icon customColor="#1E9AFF" name="ClockFilled" size={20} />;
  } else if (type === "info") {
    alertIcon = <Icon customColor="#1E9AFF" name="ClockFilled" size={20} />;
  }

  return (
    <Snackbar
      anchorOrigin={{ vertical, horizontal }}
      autoHideDuration={5000}
      open={open}
      onClose={handleClose}
    >
      <Alert icon={alertIcon} {...alertProps} onClose={handleClose}>
        <AlertTitle>{message}</AlertTitle>
        {description !== "" && description}
      </Alert>
    </Snackbar>
  );
};

export default CustomSnackbar;
