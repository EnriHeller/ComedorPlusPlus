import { ComponentType, ModalType } from "@/utils/constants/mappings.ts";
import { SnackType } from "@/utils/interfaces/components/components.ts";
import { IconName } from "@/utils/interfaces/components/icons.ts";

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
  type: ComponentType;
  onSuccess?: () => void;
  showSnackbar: (message: string, type: SnackType, description: string) => void;
}

export interface AddProductToComboModalProps extends CustomModalProps {
  id?: number;
}

export interface ProductModalProps extends CustomModalProps {
  mode: ModalType;
  id?: string;
  initialProductType?: string;
}

export interface GenericListModalProps<T> {
  open: boolean;
  setOpenModal: (value: boolean) => void;
  id?: number | string;
  title: string;
  emptyMessage: string;
  fetchFn: (token: string, id: number | string) => Promise<Response>;
  mapFn: (json: any) => T[];
  itemKey: keyof T;
  itemName: keyof T;
  itemQuantity: keyof T;
  setSelectedProduct?: (value: any) => void;
}
