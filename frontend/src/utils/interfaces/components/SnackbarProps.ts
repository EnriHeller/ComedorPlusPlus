export type SnackType = 'error' | 'warning' | 'success' | 'info' | '';

export interface SnackbarProps {
    open: boolean;
    message: string;
    description?: string;
    type: string | string[];
    vertical?: 'bottom' | 'top';
    horizontal?: 'center' | 'left' | 'right';
    onClose: () => void;
}

export interface SnackbarShortProps {
    open: boolean;
    message: string;
    description: string;
    type: SnackType;
}