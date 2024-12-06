import { useLocation, useNavigate } from 'react-router-dom';
import { 
    Box, 
    Typography, 
    Paper, 
    Button,
    Divider,
    Alert
} from '@mui/material';
import { CheckCircleOutline } from '@mui/icons-material';
import dayjs from 'dayjs';

export default function ConfirmacionCita() {
    const location = useLocation();
    const navigate = useNavigate();
    const citaConfirmada = location.state?.citaConfirmada;

    if (!citaConfirmada) {
        return (
            <Box sx={{ p: 2, maxWidth: 600, mx: 'auto', mt: 4 }}>
                <Alert severity="error">
                    No se encontró información de la cita confirmada.
                </Alert>
            </Box>
        );
    }

    const formatFecha = (fecha) => {
        return dayjs(fecha).format('DD/MM/YYYY');
    };

    const formatHora = (hora) => {
        return hora.slice(0, 5);
    };

    return (
        <Box sx={{ p: 2, maxWidth: 600, mx: 'auto', mt: 4 }}>
            <Paper sx={{ p: 3 }}>
                <Box sx={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    mb: 3 
                }}>
                    <CheckCircleOutline 
                        color="success" 
                        sx={{ fontSize: 60, mb: 2 }} 
                    />
                    <Typography variant="h5" component="h1" gutterBottom>
                        ¡Cita Agendada con Éxito!
                    </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Detalles de la Cita
                    </Typography>
                    
                    <Typography variant="body1" gutterBottom>
                        <strong>Fecha:</strong> {formatFecha(citaConfirmada.fecha)}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        <strong>Hora:</strong> {formatHora(citaConfirmada.horaInicio)}
                    </Typography>
                </Box>

                <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Datos del Paciente
                    </Typography>
                    
                    <Typography variant="body1" gutterBottom>
                        <strong>Nombre:</strong> {citaConfirmada.pacienteNombres} {citaConfirmada.pacienteApellidos}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        <strong>Documento:</strong> {citaConfirmada.pacienteTipoDocumento} {citaConfirmada.pacienteDocumento}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        <strong>Teléfono:</strong> {citaConfirmada.pacienteTelefono}
                    </Typography>
                    {citaConfirmada.pacienteCorreo && (
                        <Typography variant="body1" gutterBottom>
                            <strong>Correo:</strong> {citaConfirmada.pacienteCorreo}
                        </Typography>
                    )}
                </Box>
            </Paper>
        </Box>
    );
} 