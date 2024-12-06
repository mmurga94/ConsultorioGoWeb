import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { GetConsultorioIdByCitasPublicUrl } from '../../services/Consultorio/GetConsultorioIdByCitasPublicUrl';
import { GetSlotsDisponibles } from '../../services/Cita/GetSlotsDisponibles';
import { 
    Box, 
    Typography, 
    Grid, 
    Button, 
    Paper,
    CircularProgress,
    Alert,
    Card,
    CardContent,
    CardHeader
} from '@mui/material';
import { AccessTime } from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import dayjs from 'dayjs';
import 'dayjs/locale/es'; // Para español

export default function AgendarCitaExterno() {
    const { consultoriourl } = useParams();
    const navigate = useNavigate();
    const [consultorioId, setConsultorioId] = useState(null);
    const [fecha, setFecha] = useState(dayjs().startOf('day'));
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        obtenerConsultorioId();
    }, []);

    useEffect(() => {
        if (consultorioId) {
            obtenerSlots();
        }
    }, [consultorioId, fecha]);

    const obtenerConsultorioId = async () => {
        try {
            const resultado = await GetConsultorioIdByCitasPublicUrl(consultoriourl);
            if (resultado) {
                setConsultorioId(resultado);
            }
        } catch (error) {
            setError('Error al obtener información del consultorio');
        }
    };

    const obtenerSlots = async () => {
        if (!consultorioId) return;
        
        setLoading(true);
        setError('');
        try {
            const fechaFormateada = fecha.format('YYYY-MM-DD');
            const slotsDisponibles = await GetSlotsDisponibles(fechaFormateada, consultorioId);
            if (slotsDisponibles) {
                setSlots(slotsDisponibles);
            }
        } catch (error) {
            setError('Error al obtener horarios disponibles');
        } finally {
            setLoading(false);
        }
    };

    const formatHora = (hora) => {
        return hora.slice(0, 5);
    };

    return (
        <Box sx={{ p: 2, maxWidth: 1200, mx: 'auto', mt: 4 }}>
            <Card>
                <CardHeader
                    title={
                        <Typography variant="h5" component="h1">
                            Selecciona una fecha para tu cita
                        </Typography>
                    }
                />
                <CardContent>
                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Box sx={{ 
                        display: 'flex', 
                        flexDirection: { xs: 'column', md: 'row' },
                        gap: 4
                    }}>
                        {/* Columna del calendario */}
                        <Box sx={{ flex: 1 }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es">
                                <DateCalendar 
                                    value={fecha}
                                    onChange={(newValue) => setFecha(newValue)}
                                    disablePast
                                    dayOfWeekFormatter={(day) => {
                                        const dias = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'];
                                        return dias[day % 7];
                                    }}
                                    sx={{
                                        width: '100%',
                                        backgroundColor: 'background.paper',
                                        borderRadius: 2,
                                        boxShadow: 1,
                                        '& .MuiPickersDay-root': {
                                            fontSize: '0.875rem',
                                            margin: '2px',
                                        },
                                        '& .MuiPickersDay-today': {
                                            borderColor: 'primary.main',
                                        },
                                        '& .Mui-selected': {
                                            backgroundColor: 'primary.main',
                                            '&:hover': {
                                                backgroundColor: 'primary.dark',
                                            },
                                        },
                                    }}
                                />
                            </LocalizationProvider>
                        </Box>

                        {/* Columna de horarios */}
                        <Box sx={{ flex: 1 }}>
                            {loading ? (
                                <Box display="flex" justifyContent="center" my={4}>
                                    <CircularProgress />
                                </Box>
                            ) : fecha ? (
                                <Box>
                                    <Typography variant="h6" sx={{ mb: 2 }}>
                                        Horarios disponibles para el {fecha.format('DD/MM/YYYY')}:
                                    </Typography>
                                    {slots.length > 0 ? (
                                        <Grid container spacing={2}>
                                            {slots.map((slot, index) => (
                                                <Grid item xs={6} key={index}>
                                                    <Button
                                                        variant="outlined"
                                                        fullWidth
                                                        onClick={() => navigate(`/agendar-cita/${consultoriourl}/datos`, {
                                                            state: { 
                                                                fecha: fecha.format('YYYY-MM-DD'),
                                                                horaInicio: slot.horaInicio,
                                                                horaFin: slot.horaFin,
                                                                consultorioId: consultorioId
                                                            }
                                                        })}
                                                        sx={{
                                                            p: 1.5,
                                                            '&:hover': {
                                                                backgroundColor: 'primary.light',
                                                                color: 'white'
                                                            }
                                                        }}
                                                    >
                                                        {formatHora(slot.horaInicio)}
                                                    </Button>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    ) : (
                                        <Typography color="textSecondary">
                                            No hay horarios disponibles para esta fecha.
                                        </Typography>
                                    )}
                                </Box>
                            ) : (
                                <Typography color="textSecondary">
                                    Por favor, selecciona una fecha para ver los horarios disponibles.
                                </Typography>
                            )}
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}