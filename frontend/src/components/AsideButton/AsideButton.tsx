import {AsideButtonProps} from "@/utils/interfaces/components/asideButton.ts";
import {FC} from "react";
import { useLocation } from "wouter";
import {Stack, Typography} from "@mui/material";
import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import {IconName} from "@/components/Icon/Icon.tsx";

const AsideButton: FC<AsideButtonProps> = ({iconName, route, label}) => {
    const [currentPath, setPath] = useLocation();

    const isSelected = (route == currentPath || currentPath.startsWith(route))

    return(
        <Stack
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
            gap={'0.5rem'}
        >
            <CustomIconButton
                iconColor={isSelected ? 'var(--color-accent)' : 'var(--color-light)'}
                iconName={iconName as IconName}
                styles={{
                    width: '100%',
                    height: '2.25rem',
                    borderRadius: '6.25rem',
                    backgroundColor: isSelected ? 'var(--color-accent)' : 'var(--color-light)',
                    ':hover': {
                        filter: 'drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.25))'
                    }
                }}
                onClick={()=>{
                    if (route === '') return;
                    setPath(route)
                }}
            />
            <Typography color={'var(--color-accent)'} fontSize={16} fontFamily={'var(--font-family)'}>  {label} </Typography>
        </Stack>
    )

}

export default AsideButton;