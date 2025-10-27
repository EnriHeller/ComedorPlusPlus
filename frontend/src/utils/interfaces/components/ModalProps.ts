import {IconName} from "@/components/Icon/Icon.tsx";

export interface ModalProps {
    open: boolean;
    direction: 'column' | 'column-reverse' | 'row' | 'row-reverse';
    iconName?: IconName;
    iconColor: string;
    title: string;
    centeredTitle: boolean;
    closeIcon: boolean;
    cancelOption: boolean;
    children?: React.ReactNode;
    showButtons?: boolean;
    isSuccessModal?: boolean;
    showTitle?: boolean;
    isErrorModal?: boolean;
    width?: string;
    padding?: string;
    marginTop?: string;
    handleCancel?: () => void;
    handleClose: () => void;
    handleSubmit: () => void;
}

export interface CustomModalProps {
    open: boolean;
    setOpenModal: (open: boolean) => void;
    type: "product" | "combo" | "ingredient" | "order";
    onSuccess?: () => void;
}

export interface EditProductModalProps extends CustomModalProps {
    id?: number;
}