import { AuthenticatedTemplate, useMsal } from '@azure/msal-react';
import { InteractionStatus } from "@azure/msal-browser";
import { b2cPolicies } from '../authConfig';
import { Drawer, List, ListItem, ListItemIcon, ListItemButton, ListItemText, Typography, Box, Divider } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import LogoutIcon from '@mui/icons-material/Logout';
import ListIcon from '@mui/icons-material/List';
import { Link as RouterLink } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';

export const NavigationBar = () => {
    const { instance, inProgress } = useMsal();
    const activeAccount = instance ? instance.getActiveAccount() : null;

    const handleLogoutRedirect = () => {
        const logoutRequest = {
            postLogoutRedirectUri: "https://www.google.com",
            account: activeAccount
        };

        instance.logoutRedirect(logoutRequest)
            .catch(e => {
                console.error("Error durante el logout:", e);
            });
    };
    
    return (
        <Drawer
            variant="permanent"
            anchor="left"
            sx={{
                width: 240,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: 240,
                    boxSizing: 'border-box',
                    backgroundColor: 'primary.main',
                    color: 'white',
                },
            }}
        >
            <Box sx={{ overflow: 'auto' }}>
                <Box sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                    <LocalHospitalIcon sx={{ mr: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        Consultorio Go
                    </Typography>
                </Box>
                <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.12)' }} />
                <AuthenticatedTemplate>
                    <List>
                        <ListItemButton component={RouterLink} to="/" sx={{ color: 'white' }}>
                            <ListItemIcon>
                                <HomeIcon sx={{ color: 'white' }} />
                            </ListItemIcon>
                            <ListItemText primary="Inicio" />
                        </ListItemButton>
                        <ListItemButton component={RouterLink} to="/crear-paciente" sx={{ color: 'white' }}>
                            <ListItemIcon>
                                <PersonAddIcon sx={{ color: 'white' }} />
                            </ListItemIcon>
                            <ListItemText primary="Crear Paciente" />
                        </ListItemButton>
                        <ListItemButton component={RouterLink} to="/buscar-pacientes" sx={{ color: 'white' }}>
                            <ListItemIcon>
                                <PersonSearchIcon sx={{ color: 'white' }} />
                            </ListItemIcon>
                            <ListItemText primary="Buscar Pacientes" />
                        </ListItemButton>
                        <ListItemButton onClick={handleLogoutRedirect} sx={{ color: 'white' }}>
                            <ListItemIcon>
                                <LogoutIcon sx={{ color: 'white' }} />
                            </ListItemIcon>
                            <ListItemText primary="Cerrar sesión" />
                        </ListItemButton>
                    </List>
                </AuthenticatedTemplate>
            </Box>
        </Drawer>
    );
};
