import { SnackType } from "@/utils/interfaces/components/components.ts";
import {IconName} from "@/utils/interfaces/components/icons.ts";

export interface ModalProps {
  open: boolean;
  direction: "column" | "column-reverse" | "row" | "row-reverse";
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
  showSnackbar: (message: string, type: SnackType, description: string) => void;
}

export interface EditProductModalProps extends CustomModalProps {
  id?: number;
}

export interface IngredientsProdModalProps {
  open: boolean;
  setOpenModal: (open: boolean) => void;
  setSelectedProduct: (product: any) => void;
  id?: number;
}
