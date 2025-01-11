import { NavigationBar } from "./NavigationBar";
import { Box, Container, Typography, IconButton } from "@mui/material";
import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { GetConsultorio } from "../services/Consultorio/GetConsultorio";
import { consultorioAtom, consultorioIdAtom } from "../state/state";
import CrearConsultorio from '../pages/CrearConsultorio/CrearConsultorio'
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import { Outlet } from 'react-router-dom';

export const PageLayout = (props) => {
    const [consultorioId, setConsultorioId] = useAtom(consultorioIdAtom);
    const [, setConsultorio] = useAtom(consultorioAtom);
    const [isLoading, setIsLoadingConsultorio] = useState(true);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [open, setOpen] = useState(!isMobile);
    
    useEffect(() => {
        const getTenantId = async() => {
            const response = await GetConsultorio();
            if(response){
                setConsultorio(response)
                setConsultorioId(response.id)  
            }
            setIsLoadingConsultorio(false)      
        }
        getTenantId();
    }, []);

    const handleDrawerToggle = () => {
        setOpen(!open);
    };

    return (
        <Box sx={{ display: 'flex' }}>
            {isMobile && (
                <Box
                    component="header"
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        p: 1,
                        backgroundColor: 'primary.main',
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        zIndex: theme.zIndex.appBar,
                    }}
                >
                    <IconButton
                        color="inherit"
                        aria-label="abrir menú"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ color: 'white', mr: 2 }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" sx={{ color: 'white' }}>
                        Consultorio Go
                    </Typography>
                </Box>
            )}

            <NavigationBar open={open} handleDrawerToggle={handleDrawerToggle} />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: { xs: 0, sm: 3 },
                    mt: { xs: '64px', sm: 0 },
                    transition: theme.transitions.create('margin', {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.leavingScreen,
                    }),
                }}
            >
                {isLoading ? (
                    <Box sx={{ 
                        maxWidth: 400, 
                        margin: "auto", 
                        mt: 4,
                        p: { xs: 2, sm: 0 }
                    }}> 
                        <Typography variant="h4" gutterBottom align="center">
                            Cargando Datos ...
                        </Typography>
                    </Box>
                ) : (
                    <Container maxWidth={false} sx={{ 
                        maxWidth: '95%',
                        px: { xs: 1, sm: 2, md: 3 }
                    }}>
                        {consultorioId ? <Outlet/> : <CrearConsultorio />}
                    </Container>
                )}
            </Box>
        </Box>
    );
}