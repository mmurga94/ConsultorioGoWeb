import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AgendarCita } from '../../services/Cita/AgendarCita';
import { 
    Box, 
    Typography, 
    TextField, 
    Button, 
    Grid, 
    Paper,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Alert,
    CircularProgress
} from '@mui/material';
import { TIPOS_DOCUMENTO } from '../../constants';
import dayjs from 'dayjs';

export default function DatosPaciente() {
    const location = useLocation();
    const navigate = useNavigate();
    const { consultoriourl } = useParams();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        pacienteTipoDocumento: '',
        pacienteDocumento: '',
        pacienteNombres: '',
        pacienteApellidos: '',
        pacienteTelefono: '',
        pacienteCorreo: '',
        fecha: location.state?.fecha || '',
        horaInicio: location.state?.horaInicio || '',
        horaFin: location.state?.horaFin || ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const formatearHora = (hora) => {
                if (!hora) return null;
                const [hh, mm] = hora.split(':');
                return `${hh.padStart(2, '0')}:${mm.padStart(2, '0')}:00`;
            };

            const citaData = {
                fecha: formData.fecha,
                horaInicio: formatearHora(formData.horaInicio),
                horaFin: formatearHora(formData.horaFin),
                estado: 0,
                consultorioId: location.state?.consultorioId,
                pacienteNombres: formData.pacienteNombres,
                pacienteApellidos: formData.pacienteApellidos,
                pacienteTipoDocumento: formData.pacienteTipoDocumento,
                pacienteDocumento: formData.pacienteDocumento,
                pacienteCorreo: formData.pacienteCorreo,
                pacienteTelefono: formData.pacienteTelefono
            };

            const respuesta = await AgendarCita(citaData, location.state?.consultorioId);
            navigate(`/agendar-cita/${consultoriourl}/confirmacion`, {
                state: { citaConfirmada: respuesta }
            });
        } catch (error) {
            console.error('Error detallado:', error.response?.data);
            setError('Error al agendar la cita. Por favor, intente nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    const formatFecha = (fecha) => {
        return dayjs(fecha).format('DD/MM/YYYY');
    };

    return (
        <Box sx={{ p: 2, maxWidth: 600, mx: 'auto', mt: 4 }}>
            <Paper sx={{ p: 3 }}>
                <Typography variant="h5" component="h1" gutterBottom>
                    Datos para tu cita
                </Typography>

                <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle1" gutterBottom>
                        Fecha: {formatFecha(formData.fecha)}
                    </Typography>
                    <Typography variant="subtitle1" gutterBottom>
                        Hora: {formData.horaInicio.slice(0, 5)}
                    </Typography>
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth required>
                                <InputLabel>Tipo de Documento</InputLabel>
                                <Select
                                    name="pacienteTipoDocumento"
                                    value={formData.pacienteTipoDocumento}
                                    onChange={handleInputChange}
                                    label="Tipo de Documento"
                                >
                                    {TIPOS_DOCUMENTO.map((tipo) => (
                                        <MenuItem key={tipo.value} value={tipo.value}>
                                            {tipo.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                required
                                label="Número de Documento"
                                name="pacienteDocumento"
                                value={formData.pacienteDocumento}
                                onChange={handleInputChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                required
                                label="Nombres"
                                name="pacienteNombres"
                                value={formData.pacienteNombres}
                                onChange={handleInputChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                required
                                label="Apellidos"
                                name="pacienteApellidos"
                                value={formData.pacienteApellidos}
                                onChange={handleInputChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                required
                                label="Teléfono"
                                name="pacienteTelefono"
                                type="tel"
                                value={formData.pacienteTelefono}
                                onChange={handleInputChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Correo Electrónico"
                                name="pacienteCorreo"
                                type="email"
                                value={formData.pacienteCorreo}
                                onChange={handleInputChange}
                            />
                        </Grid>
                    </Grid>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                        <Button
                            variant="outlined"
                            onClick={() => navigate(-1)}
                            disabled={loading}
                        >
                            Volver
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <CircularProgress size={24} sx={{ mr: 1 }} color="inherit" />
                                    Agendando...
                                </>
                            ) : (
                                'Agendar Cita'
                            )}
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
} 