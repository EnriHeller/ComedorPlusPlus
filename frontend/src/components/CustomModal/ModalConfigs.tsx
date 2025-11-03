import { Typography } from "@mui/material";
import { useState } from "react";

import CustomModal from "@/components/CustomModal/CustomModal.tsx";
import {IconName} from "@/utils/interfaces/components/icons.ts";

const Modals = () => {
  const [modalOptions, setModalOptions] = useState({
    open: false,
    iconName: "MailPencil" as IconName,
    iconColor: "",
    title: "",
    centeredTitle: false,
    showButtons: true,
    cancelOption: true,
    closeIcon: false,
    rowDirection: true,
    isErrorModal: false,
    content: <div />,
    isSuccessModal: false,
    width: undefined,
    marginTop: undefined,
    handleCancel: () => {},
    handleSubmit: () => {},
  });
  const handleOpenSuccessModal = (m: string, i: IconName, onSubmit?: () => void) => {
    setModalOptions({
      ...modalOptions,
      open: true,
      iconName: i,
      closeIcon: true,
      rowDirection: true,
      centeredTitle: false,
      isSuccessModal: true,
      iconColor: "primary.900",
      title: "¡Todo listo!",
      content: (
        <Typography
          sx={{
            lineHeight: "1.5rem",
            fontWeight: 500,
            letterSpacing: "0.00225rem",
            fontSize: "1.125rem",
            fontFamily: "var(--font-family)",
          }}
        >
          {" "}
          {m}{" "}
        </Typography>
      ),
      cancelOption: false,
      handleSubmit: () => {
        hideModal();
        if (onSubmit !== undefined) onSubmit();
      },
    });
  };
  const handleOpenErrorModal = (m: string, t: string, i: IconName, onSubmit?: () => void) => {
    setModalOptions({
      ...modalOptions,
      open: true,
      iconName: i,
      closeIcon: true,
      isErrorModal: false,
      rowDirection: true,
      centeredTitle: true,
      isSuccessModal: false,
      iconColor: "error.800",
      title: t,
      showButtons: false,
      content: (
        <Typography
          sx={{
            display: "flex",
            alignItems: "center",
            margin: "auto",
            textAlign: "center",
            width: "100%",
            lineHeight: "1.5rem",
            fontWeight: 500,
            letterSpacing: "0.00225rem",
            fontSize: "1.125rem",
            fontFamily: "var(--font-family)",
          }}
        >
          {" "}
          {m}{" "}
        </Typography>
      ),
      cancelOption: false,
      handleSubmit: () => {
        hideModal();
        if (onSubmit !== undefined) onSubmit();
      },
    });
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const showModal = (item: any) => {
    setModalOptions({
      ...modalOptions,
      open: true,
      iconName: item.modalIconName,
      iconColor: item.modalIconColor,
      title: item.modalTitle,
      showButtons: item.showButtons,
      centeredTitle: item.centeredTitle ?? false,
      content: item.content,
      rowDirection: item.rowDirection ?? true,
      closeIcon: item.closeIcon ?? false,
      handleCancel: item.handleCancel ? item.handleCancel : () => {},
      handleSubmit: item.handleSubmit ? item.handleSubmit : () => {},
      width: item.width,
      marginTop: item.marginTop,
    });
  };
  const hideModal = () => {
    setModalOptions({
      ...modalOptions,
      open: false,
      iconName: "MailPencil" as IconName,
      iconColor: "",
      title: "",
      showButtons: true,
      content: <div />,
      handleSubmit: () => {},
    });
  };
  const Modals = () => {
    return (
      <CustomModal
        cancelOption={modalOptions.cancelOption}
        centeredTitle={modalOptions.centeredTitle}
        closeIcon={modalOptions.closeIcon}
        direction={modalOptions.rowDirection ? "row" : "column"}
        handleCancel={modalOptions.handleCancel}
        handleClose={hideModal}
        handleSubmit={modalOptions.handleSubmit}
        iconColor={modalOptions.iconColor}
        iconName={modalOptions.iconName}
        isSuccessModal={modalOptions.isSuccessModal}
        marginTop={modalOptions.marginTop}
        open={modalOptions.open}
        showButtons={modalOptions.showButtons}
        title={modalOptions.title}
        width={modalOptions.width}
      >
        {" "}
        {modalOptions.content}{" "}
      </CustomModal>
    );
  };
  return {
    showModal: showModal,
    hideModal: hideModal,
    showSuccessModal: handleOpenSuccessModal,
    showErrorModal: handleOpenErrorModal,
    Modals,
  };
};
export default Modals;
