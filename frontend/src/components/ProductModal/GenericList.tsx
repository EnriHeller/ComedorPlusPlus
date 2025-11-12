import { Box, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import { CloseButton, ModalTitle } from "@/components/CustomModal/Utils.tsx";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { GenericListModalProps } from "@/utils/interfaces/components/ModalProps.ts";

export const GenericListModal = <T,>({
  open,
  setOpenModal,
  id,
  title,
  emptyMessage,
  fetchFn,
  mapFn,
  itemKey,
  itemName,
  itemQuantity,
  setSelectedProduct,
}: GenericListModalProps<T>) => {
  const [data, setData] = useState<T[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();

  const handleClose = () => {
    setData([]);
    setSelectedProduct?.(undefined);
    setOpenModal(!open);
  };

  const fetchData = async () => {
    if (!id) return;
    try {
      const token = await getToken();
      const res = await fetchFn(token, id);
      const parsed = await handleResponse(res, (json) => mapFn(json));
      setData(parsed);
    } catch {
      setData([]);
    }
  };

  useEffect(() => {
    if (open && id) fetchData();
  }, [id, open]);

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      sx={{ "& .MuiDialog-paper": { width: { xs: "calc(100vw - 4rem)", sm: "25rem" } } }}
    >
      <DialogContent
        sx={{ padding: { xs: "0.75rem", sm: "1.5rem" }, display: "flex", flexDirection: "column", gap: 2 }}
      >
        <CloseButton setOpenModal={setOpenModal} open={open} />
        <Stack gap={2} sx={{ overflowY: "auto", paddingRight: "0.3rem" }}>
          <ModalTitle title={title} />
          {data.length > 0 ? (
            <Stack gap={1.5}>
              {data.map((item) => (
                <Box
                  key={String(item[itemKey])}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 16px",
                    background: "rgba(156, 163, 175, 0.1)",
                    border: "1px solid #9ca3af",
                    borderRadius: "30px",
                    "&:hover": { background: "rgba(156, 163, 175, 0.2)", transform: "translateX(4px)" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "#9ca3af" }}>
                      ID: {String(item[itemKey])}
                    </Typography>
                    <Typography sx={{ fontSize: "14px", fontWeight: 500, color: "#1f2937" }}>
                      {String(item[itemName])}
                    </Typography>
                  </Box>
                  <Typography sx={{ fontSize: "14px", fontWeight: 600, color: "#1f2937" }}>
                    Cantidad: {String(item[itemQuantity])}
                  </Typography>
                </Box>
              ))}
            </Stack>
          ) : (
            <Box sx={{ textAlign: "center", padding: "2rem", color: "#9ca3af", fontStyle: "italic" }}>
              <Typography>{emptyMessage}</Typography>
            </Box>
          )}
        </Stack>
      </DialogContent>
    </Dialog>
  );
};
