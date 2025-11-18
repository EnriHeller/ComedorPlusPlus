export const dialogContentStyles = {
  padding: { xs: "0.75rem", sm: "1.5rem" },
  position: "relative",
  display: "flex",
  flexDirection: "column",
  gap: 2,
  maxHeight: { xs: "calc(100vh - 4rem)", sm: "30rem" },
  overflowX: "hidden",
};

export const dialogStyles = {
  "& .MuiDialog-paper": {
    width: { xs: "calc(100vw - 4rem)", sm: "25rem" },
    maxWidth: { xs: "calc(100vw - 4rem)", sm: "25rem" },
    margin: { xs: "1rem", sm: "2rem" },
    boxSizing: "border-box",
  },
};

export const getStatusStyles = (status: string) => {
  const colors: Record<string, { bg: string; border: string; hover: string; shadow: string }> = {
    CANCELED: {
      bg: "rgba(239, 68, 68, 0.1)",
      border: "#ef4444",
      hover: "rgba(239, 68, 68, 0.2)",
      shadow: "0 2px 8px rgba(239, 68, 68, 0.3)",
    },
    PENDING: {
      bg: "rgba(156, 163, 175, 0.1)",
      border: "#9ca3af",
      hover: "rgba(156, 163, 175, 0.2)",
      shadow: "0 2px 8px rgba(156, 163, 175, 0.3)",
    },
    PROCESSING: {
      bg: "rgba(251, 191, 36, 0.1)",
      border: "#fbbf24",
      hover: "rgba(251, 191, 36, 0.2)",
      shadow: "0 2px 8px rgba(251, 191, 36, 0.3)",
    },
    READY: {
      bg: "rgba(59, 130, 246, 0.1)",
      border: "#3b82f6",
      hover: "rgba(59, 130, 246, 0.2)",
      shadow: "0 2px 8px rgba(59, 130, 246, 0.3)",
    },
    COMPLETED: {
      bg: "rgba(34, 197, 94, 0.1)",
      border: "#22c55e",
      hover: "rgba(34, 197, 94, 0.2)",
      shadow: "0 2px 8px rgba(34, 197, 94, 0.3)",
    },
  };

  return colors[status] || colors.PENDING;
};

export const getUserStyles = (role: string) => {
  const colors: Record<string, { bg: string; border: string; hover: string; shadow: string }> = {
    ROLE_ADMIN: {
      bg: "rgba(59, 130, 246, 0.1)",
      border: "#3b82f6",
      hover: "rgba(59, 130, 246, 0.2)",
      shadow: "0 2px 8px rgba(59, 130, 246, 0.3)",
    },
    ROLE_CHEF: {
      bg: "rgba(251, 146, 60, 0.1)",
      border: "#fb923c",
      hover: "rgba(251, 146, 60, 0.2)",
      shadow: "0 2px 8px rgba(251, 146, 60, 0.3)",
    },
    ROLE_USER: {
      bg: "rgba(16, 185, 129, 0.1)",
      border: "#10b981",
      hover: "rgba(16, 185, 129, 0.2)",
      shadow: "0 2px 8px rgba(16, 185, 129, 0.3)",
    },
  };

  return colors[role] || colors.ROLE_USER;
};
