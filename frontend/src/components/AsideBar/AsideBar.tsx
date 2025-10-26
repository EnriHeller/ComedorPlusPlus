import {Stack, Typography} from '@mui/material';
import logo from '../../media/pictures/logo.png';
import {MENU_BUTTONS} from "@/utils/constants/MenuButtons.ts";
import AsideButton from "@/components/AsideButton/AsideButton.tsx";
import {useToken} from "@/services/TokenContext.tsx";
import {USER_ROLES, UserRoleKey} from "@/utils/constants/UserRoles.ts";
import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import {IconName} from "@/components/Icon/Icon.tsx";
import {useLocation} from "wouter";

const AsideBar = () => {
    const [, setPath] = useLocation();
    const [tokenState, setTokenState] = useToken();
    const roleKey = tokenState.state === 'LOGGED_IN' ? tokenState.tokens.role : USER_ROLES.NONE.key;
    const roleLabel = Object.values(USER_ROLES).find(r => r.key === roleKey)?.label ?? 'Sin Rol';

    const handleLogOut = () => {
        setTokenState({ state: "LOGGED_OUT" });
    }

    return (
        <Stack
            sx={{
                minWidth: '7.5rem',
                maxWidth: '7.5rem',
                backgroundColor: 'var(--color-cream)',
                borderRadius: '0.5rem',
                padding: '1.25rem 0.75rem 1.25rem 0.75rem',
                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.15)',
                height: '100%',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '3rem'
            }}
        >
            <Stack gap={'2rem'}>
                <img
                    src={logo}
                    alt="Logo"
                    style={{ filter: 'drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.25))', maxWidth: '7.5rem', marginRight: '0.75rem', cursor: 'pointer'}}
                    onClick={()=>{
                        setPath('/')
                    }}
                />

                <Typography color='var(--color-neutral)' fontSize={16} textAlign='center' fontFamily='var(--font-family)'> {roleLabel}</Typography>
            </Stack>

            <Stack gap={'1rem'}>
                {MENU_BUTTONS.filter((button) => button.roles.includes(roleKey as UserRoleKey) || !button.roles)
                    .map((button, _) =>
                    <AsideButton iconName={button.iconName} label={button.label} route={button.route}>
                    </AsideButton>
                )}
            </Stack>

            <Stack marginTop={'5rem'}>
                <CustomIconButton
                    iconName={'LogOut' as IconName}
                    iconColor={'var(--color-light)'}
                    onClick={handleLogOut}
                />
            </Stack>
        </Stack>
    );
}

export default AsideBar;