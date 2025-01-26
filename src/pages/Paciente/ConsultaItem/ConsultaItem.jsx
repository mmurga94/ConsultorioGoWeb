import React from 'react';
import { Link } from 'react-router-dom';
import { 
    ListItem, 
    ListItemText, 
    Typography, 
    Box,
    Button,
    useTheme,
    useMediaQuery
} from '@mui/material';
import { MedicalServices, Visibility } from '@mui/icons-material';

const ConsultaItem = ({ consulta }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    return (
        <ListItem
            sx={{
                flexDirection: 'column',
                alignItems: 'stretch',
                py: { xs: 2, sm: 1 }
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                <ListItemText
                    primary={
                        <Box display="flex" 
                            alignItems="center"
                            sx={{ mb: { xs: 1, sm: 0 } }}
                        >
                            <MedicalServices sx={{ 
                                mr: 1, 
                                color: 'primary.main',
                                fontSize: { xs: '1.2rem', sm: '1.5rem' }
                            }} />
                            <Typography variant="subtitle1" 
                                sx={{ 
                                    fontSize: { xs: '0.9rem', sm: '1rem' }
                                }}
                            >
                                {new Date(consulta.fecha).toLocaleDateString()}
                            </Typography>
                        </Box>
                    }
                    secondary={
                        <Box sx={{ mt: { xs: 1, sm: 0 } }}>
                            <Typography variant="body2" 
                                sx={{ 
                                    fontSize: { xs: '0.8rem', sm: '0.875rem' },
                                    mb: 0.5
                                }}
                            >
                                <Typography component="span" fontWeight="bold">Motivo: </Typography>
                                {consulta.motivo}
                            </Typography>
                            <Typography variant="body2"
                                sx={{ 
                                    fontSize: { xs: '0.8rem', sm: '0.875rem' }
                                }}
                            >
                                <Typography component="span" fontWeight="bold">Diagnóstico: </Typography>
                                {consulta.diagnostico}
                            </Typography>
                        </Box>
                    }
                />
            </Box>
            <Box sx={{ 
                width: '100%',
                mt: 1
            }}>
                <Button
                    component={Link}
                    to={`/consulta/${consulta.id}`}
                    variant="outlined"
                    startIcon={<Visibility />}
                    fullWidth
                >
                    Ver detalles
                </Button>
            </Box>
        </ListItem>
    );
};

export default ConsultaItem;
