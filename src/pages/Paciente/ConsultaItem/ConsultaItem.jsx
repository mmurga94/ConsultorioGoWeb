import React from 'react';
import { Link } from 'react-router-dom';
import { 
    ListItem, 
    ListItemText, 
    Typography, 
    Box,
    Button
} from '@mui/material';
import { MedicalServices, Visibility } from '@mui/icons-material';

const ConsultaItem = ({ consulta }) => {
    return (
        <ListItem
            secondaryAction={
                <Button
                    component={Link}
                    to={`/consulta/${consulta.id}`}
                    variant="outlined"
                    startIcon={<Visibility />}
                >
                    Ver detalles
                </Button>
            }
        >
            <ListItemText
                primary={
                    <Box display="flex" alignItems="center">
                        <MedicalServices sx={{ mr: 1, color: 'primary.main' }} />
                        <Typography variant="subtitle1">
                            {new Date(consulta.fecha).toLocaleDateString()}
                        </Typography>
                    </Box>
                }
                secondary={
                    <>
                        <Typography variant="body2">Motivo: {consulta.motivo}</Typography>
                        <Typography variant="body2">Diagnóstico: {consulta.diagnostico}</Typography>
                    </>
                }
            />
        </ListItem>
    );
};

export default ConsultaItem;
