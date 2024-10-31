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
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'stretch', sm: 'center' },
                gap: 1,
                py: { xs: 2, sm: 1 }
            }}
            secondaryAction={!isMobile && (
                <Button
                    component={Link}
                    to={`/consulta/${consulta.id}`}
                    variant="outlined"
                    startIcon={<Visibility />}
                >
                    Ver detalles
                </Button>
            )}
        >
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
                            Motivo: {consulta.motivo}
                        </Typography>
                        <Typography variant="body2"
                            sx={{ 
                                fontSize: { xs: '0.8rem', sm: '0.875rem' }
                            }}
                        >
                            Diagnóstico: {consulta.diagnostico}
                        </Typography>
                    </Box>
                }
            />
            {isMobile && (
                <Button
                    component={Link}
                    to={`/consulta/${consulta.id}`}
                    variant="outlined"
                    startIcon={<Visibility />}
                    fullWidth
                    sx={{ mt: 1 }}
                >
                    Ver detalles
                </Button>
            )}
        </ListItem>
    );
};

export default ConsultaItem;
