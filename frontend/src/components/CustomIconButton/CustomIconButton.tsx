import {IconButton} from "@mui/material";
import {FC} from "react";
import Icon from "@/components/Icon/Icon.tsx";
import {IconButtonProps} from "@/utils/interfaces/components/IconButtonProps.ts";

const CustomIconButton: FC<IconButtonProps> = ({
    iconName, iconSize=24, iconColor, styles, disabled=false, onClick
}) => {
    return (
        <IconButton disabled={disabled} sx={styles} onClick={onClick}>
            <Icon customColor={iconColor} name={iconName} size={iconSize} />
        </IconButton>
    );
}

export default CustomIconButton;