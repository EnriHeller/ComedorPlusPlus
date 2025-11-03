import { Box, Modal, Stack, Typography } from '@mui/material';
import { FC } from 'react';
import {ModalProps} from "@/utils/interfaces/components/ModalProps.ts";
import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import Icon from "@/components/Icon/Icon.tsx";
import SimpleButton from '../SimpleButton/SimpleButton';

const CustomModal: FC<ModalProps> = ({open,
    handleClose,
    direction,
    iconColor,
    iconName,
    title,
    centeredTitle,
    closeIcon,
    cancelOption,
    showButtons = true,
    showTitle = true,
    children,
    isSuccessModal = false,
    isErrorModal = false,
    width = '550px',
    marginTop = '32px',
    padding = '2rem',
    handleCancel,
    handleSubmit}) => {
    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        borderRadius: '1rem',
        width: width,
        bgcolor: 'var(--color-cream)',
        boxShadow: 24,
        p: padding,
    };

    const isRowDirection = direction === 'row';

    const closeIconComponent = () => {
        return (
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginLeft: 'auto',
                    marginRight: 0,
                }}
            >
                <CustomIconButton
                    iconName="X"
                    styles={{
                        padding: 0,
                        border: 0,
                        marginBottom: 4.5,
                        color: 'secondary.300',
                        ':hover': { backgroundColor: 'background.iconHover' },
                    }}
                    onClick={() => {
                        handleCancel && handleCancel();
                        handleClose();
                    }}
                />
            </Box>
        );
    };

    return (
        <Modal
            aria-labelledby="create-modal"
            open={open}
            onClose={() => {
                handleClose();
                handleCancel && handleCancel();
            }}
        >
            <Box sx={style}>
                <Stack
                    direction={isErrorModal ? 'column' : 'row'}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                    }}
                >
                    {showTitle && (
                        <Stack
                            direction={direction}
                            sx={{
                                display: 'flex',
                                margin: centeredTitle ? 'auto' : 0,
                                width: isRowDirection ? '100%' : '80%',
                                alignItems: isRowDirection ? null : 'center',
                                gap: '1rem',
                            }}
                        >
                            {iconName ? (
                                <Icon customColor={iconColor} name={iconName} size={32} />
                            ) : null}
                            <Typography
                                color='var(--color-primary)'
                                sx={{
                                    textAlign: centeredTitle ? 'center' : 'left',
                                    paddingTop: '.3rem',
                                    lineHeight: '1.5rem',
                                    fontWeight: 600,
                                    letterSpacing: '0.00225rem',
                                    fontSize: '1.125rem',
                                    fontFamily: 'var(--font-family)'
                                }}
                            >
                                {title}
                            </Typography>
                        </Stack>
                    )}
                    {closeIcon && closeIconComponent()}
                </Stack>
                <Stack mt={marginTop}>{children}</Stack>
                {showButtons && (
                    <Stack
                        direction="row"
                        marginTop={'3rem'}
                        spacing={1}
                        sx={{ display: 'flex', justifyContent: 'flex-end' }}
                    >
                        {cancelOption && (
                            <SimpleButton
                                color="primary.700"
                                fullWidth={false}
                                text={'Cancelar'}
                                type="button"
                                variant="text"
                                onClick={handleClose}
                            />
                        )}
                        <SimpleButton
                            fullWidth={false}
                            text={isSuccessModal ? 'Aceptar' : 'Confirmar'}
                            type={'submit'}
                            variant="contained"
                            onClick={handleSubmit}
                        />
                    </Stack>
                )}
            </Box>
        </Modal>
    );
};

export default CustomModal;