import { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../state/state';
import { GetCitas } from '../../services/Cita/GetCitas';
import dayjs from 'dayjs';
import { 
    Box, 
    Typography, 
    Card, 
    Grid,
    Alert,
} from '@mui/material';
import { 
    DateCalendar,
} from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import 'dayjs/locale/es';
import CitasDelDia from './CitasDelDia/CitasDelDia';
import SinCitasCard from './SinCitasCard/SinCitasCard';
import CitaLoadingCard from './CitaLoadingCard/CitaLoadigCard';

export default function Citas() {
    const [consultorioId] = useAtom(consultorioIdAtom);
    const [citas, setCitas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [fechaSeleccionada, setFechaSeleccionada] = useState(dayjs());
    
    const obtenerCitas = async () => {
        setLoading(true);
        setError('');
        try {
            const fechaInicial = fechaSeleccionada.startOf('month').format('YYYY-MM-DD');
            const fechaFinal = fechaSeleccionada.endOf('month').format('YYYY-MM-DD');
            
            const citasData = await GetCitas(fechaInicial, fechaFinal, consultorioId);
            setCitas(citasData);
        } catch (error) {
            setError('Error al cargar las citas');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        obtenerCitas();
    }, [consultorioId, fechaSeleccionada]);

    const citasDelDia = citas.filter(cita => 
        dayjs(cita.fecha).isSame(fechaSeleccionada, 'day')
    ).sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));

    return (
        <Box sx={{ p: 3, maxWidth: 1400, margin: '0 auto' }}>
            <Typography 
                variant="h4" 
                gutterBottom 
                sx={{ 
                    fontWeight: 'bold',
                    color: 'primary.main',
                    mb: 4 
                }}
            >
                Calendario de Citas del Doctor
            </Typography>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            <Grid container spacing={4}>
                {/* Calendario */}
                <Grid item xs={12} md={6}>
                    <Card 
                        elevation={3}
                        sx={{ 
                            p: 3,
                            borderRadius: 2,
                            height: '100%'
                        }}
                    >
                        <Typography 
                            variant="h5" 
                            gutterBottom
                            sx={{ 
                                fontWeight: 500,
                                mb: 3
                            }}
                        >
                            Calendario
                        </Typography>
                        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es">
                            <DateCalendar 
                                value={fechaSeleccionada}
                                onChange={(newValue) => setFechaSeleccionada(newValue)}
                                sx={{
                                    width: '100%',
                                    '& .MuiPickersDay-root': {
                                        fontWeight: 500,
                                        position: 'relative',
                                    },
                                    '& .MuiPickersDay-today': {
                                        borderColor: 'primary.main',
                                        color: 'primary.main',
                                        '&:not(.Mui-selected)': {
                                            border: '1px solid',
                                            borderColor: 'primary.main',
                                        }
                                    },
                                    '& .Mui-selected': {
                                        backgroundColor: 'primary.main',
                                        color: 'white',
                                        '&:hover': {
                                            backgroundColor: 'primary.dark',
                                        },
                                        '&:focus': {
                                            backgroundColor: 'primary.main',
                                        }
                                    }
                                }}
                                dayOfWeekFormatter={(day) => {
                                    const dias = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'];
                                    return dias[day % 7];
                                }}
                            />
                        </LocalizationProvider>
                    </Card>
                </Grid>

                {/* Lista de Citas */}
                <Grid item xs={12} md={6}>
                    <Card 
                        elevation={3}
                        sx={{ 
                            p: 3,
                            borderRadius: 2,
                            height: '100%',
                            position: 'relative'
                        }}
                    >
                        <Typography 
                            variant="h5" 
                            sx={{ 
                                fontWeight: 500,
                                mb: 3
                            }}
                        >
                            Citas para {fechaSeleccionada.format('DD/MM/YYYY')}
                        </Typography>

                        {loading ? (
                            <CitaLoadingCard />
                        ) : (
                            <Box sx={{ mt: 2 }}>
                                {citasDelDia.length > 0 ? (
                                    <CitasDelDia citasDelDia={citasDelDia} />
                                ) : (
                                    <SinCitasCard />
                                )}
                            </Box>
                        )}
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
} 