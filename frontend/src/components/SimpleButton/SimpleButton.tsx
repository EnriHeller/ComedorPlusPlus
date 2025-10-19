import { FC } from 'react';
import { Button, CircularProgress } from '@mui/material';
import { ButtonsBaseProps } from '@/utils/interfaces/components/IconButtonProps';
import Icon from '../Icon/Icon';


const SimpleButton: FC<ButtonsBaseProps> = ({
  variant,
  text,
  fullWidth,
  type,
  startIconName,
  endIconName,
  iconSize = 24,
  isLoading,
  disabled,
  size = 'large',
  color,
  fontSize,
  letterSpacing = '0.07813rem',
  customStyles,
  fontWeight = 600,
  iconColor,
  onClick,
}) => {
  return (
    <Button
      disabled={disabled}
      endIcon={
        endIconName ? (
          <Icon customColor={iconColor} name={endIconName} size={iconSize} />
        ) : null
      }
      fullWidth={fullWidth}
      size={size}
      startIcon={
        startIconName ? (
          <Icon customColor={iconColor} name={startIconName} size={iconSize} />
        ) : null
      }
      sx={{
        borderRadius: '3.125rem',
        textTransform: 'none',
        color: color,
        fontSize: fontSize,
        letterSpacing: letterSpacing,
        fontWeight: fontWeight,
        ...customStyles,
      }}
      type={type}
      variant={variant}
      onClick={onClick}
    >
      {isLoading ? (
        <CircularProgress
          size={'1.125rem'}
          // add color when necessary
        />
      ) : (
        text
      )}
    </Button>
  );
};

export default SimpleButton;