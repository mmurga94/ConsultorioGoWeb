import { NavigationBar } from "./NavigationBar";
import { Box, Container, Typography } from "@mui/material";
import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { GetConsultorio } from "../services/Consultorio/GetConsultorio";
import { consultorioAtom, consultorioIdAtom } from "../state/state";
import CrearConsultorio from '../pages/CrearConsultorio/CrearConsultorio'

export const PageLayout = (props) => {
    const [consultorioId, setConsultorioId] = useAtom(consultorioIdAtom);
    const [, setConsultorio] = useAtom(consultorioAtom);
    const [isLoading, setIsLoadingConsultorio] = useState(true);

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
    }, [])

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
            <NavigationBar />
            <Box component="main" sx={{width: '100%' }}>
                {
                    isLoading ? (
                        <Box sx={{ maxWidth: 400, margin: "auto", mt: 4 }}> 
                            <Typography variant="h4" gutterBottom>
                                Cargando Datos ...
                            </Typography>
                        </Box>
                    ) : (
                        <Container maxWidth={false} sx={{ maxWidth: '95%' }}>
                            {consultorioId ? props.children : <CrearConsultorio />}
                        </Container>
                    )
                }
            </Box>
        </Box>
    );
}