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
