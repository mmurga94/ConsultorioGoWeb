import { AuthenticatedTemplate, useMsal } from '@azure/msal-react';
import { 
    Drawer, 
    List, 
    ListItemIcon, 
    ListItemButton, 
    ListItemText, 
    Typography, 
    Box, 
    Divider, 
    IconButton,
    useTheme,
    useMediaQuery
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link as RouterLink } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import SettingsIcon from '@mui/icons-material/Settings';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const DRAWER_WIDTH = 280;
const CLOSED_DRAWER_WIDTH =70;

// Estilos comunes extraídos
const commonListItemStyles = {
    color: 'white', 
    minHeight: 48,
    px: 2.5,
};

const commonListItemIconStyles = {
    minWidth: 0,
    justifyContent: 'center',
    color: 'white'
};

// Componente para los items del menú
const MenuItem = ({ to, icon: Icon, text, onClick, open, isMobile, handleDrawerToggle }) => {
    const handleClick = (e) => {
        if (onClick) {
            onClick(e);
        }
        if (isMobile) {
            handleDrawerToggle();
        }
    };

    return (
        <ListItemButton 
            component={to ? RouterLink : 'button'} 
            to={to} 
            onClick={handleClick}
            sx={{ 
                ...commonListItemStyles,
                justifyContent: open ? 'initial' : 'center',
            }}
        >
            <ListItemIcon sx={{ 
                ...commonListItemIconStyles,
                mr: open ? 2 : 'auto', 
            }}>
                <Icon />
            </ListItemIcon>
            {open && <ListItemText primary={text} />}
        </ListItemButton>
    );
};

export const NavigationBar = ({ open, handleDrawerToggle }) => {
    const { instance } = useMsal();
    const activeAccount = instance?.getActiveAccount();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const handleLogoutRedirect = () => {
        instance.logoutRedirect({
            postLogoutRedirectUri: "https://www.google.com",
            account: activeAccount
        }).catch(e => console.error("Error durante el logout:", e));
    };

    const menuItems = [
        { to: "/", icon: HomeIcon, text: "Inicio" },
        { to: "/crear-paciente", icon: PersonAddIcon, text: "Crear Paciente" },
        { to: "/buscar-pacientes", icon: PersonSearchIcon, text: "Buscar Pacientes" },
        { to: "/citas", icon: CalendarMonthIcon, text: "Citas" },
        { to: "/configuracion", icon: SettingsIcon, text: "Configuración" },
        { onClick: handleLogoutRedirect, icon: LogoutIcon, text: "Cerrar sesión" }
    ];

    return (
        <AuthenticatedTemplate>
            <Drawer
                variant={isMobile ? "temporary" : "permanent"}
                anchor={isMobile ? "top" : "left"}
                open={isMobile ? open : true}
                onClose={handleDrawerToggle}
                sx={{
                    width: isMobile ? '100%' : (open ? DRAWER_WIDTH : CLOSED_DRAWER_WIDTH),
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width:  isMobile ? '100%' : (open ? DRAWER_WIDTH : CLOSED_DRAWER_WIDTH),
                        boxSizing: 'border-box',
                        backgroundColor: 'primary.main',
                        color: 'white',
                        overflowX: 'hidden',
                    },
                }}
                ModalProps={{ keepMounted: true }}
            >
                <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {/* Header */}
                    <Box sx={{ 
                        p: 2.5, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: isMobile ? 'flex-start' : 'space-between', 
                        minHeight: '64px',
                        gap: 2
                    }}>
                        {isMobile && (
                            <>
                                <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
                                    <KeyboardArrowUpIcon />
                                </IconButton>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <LocalHospitalIcon sx={{ fontSize: 28 }} />
                                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                        Consultorio Go
                                    </Typography>
                                </Box>
                            </>
                        )}
                        {!isMobile && (
                            <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
                                {open ? (
                                    <>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <LocalHospitalIcon sx={{ fontSize: 28 }} />
                                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                                Consultorio Go
                                            </Typography>
                                        </Box>
                                        <ChevronLeftIcon />

                                    </>
                                ) : (
                                    <MenuIcon />
                                )}
                            </IconButton>
                        )}
                    </Box>
                    <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.12)' }} />
                    
                    {/* Menu Items */}
                    <List sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1,
                        p: 1
                    }}>
                        {menuItems.map((item, index) => (
                            <MenuItem 
                                key={index} 
                                {...item} 
                                open={true}
                                isMobile={isMobile}
                                handleDrawerToggle={handleDrawerToggle}
                            />
                        ))}
                    </List>
                </Box>
            </Drawer>
        </AuthenticatedTemplate>
    );
};
