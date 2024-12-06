import dayjs from 'dayjs';
import { useState } from 'react';
import { useAtom } from 'jotai';
import { Paper, Box, Typography, Avatar, Chip, Button } from '@mui/material';
import { AccessTime, CheckCircle, PlayArrow } from '@mui/icons-material';
import { ConfirmarCita } from '../../../services/Cita/ConfirmarCita';
import { consultorioIdAtom } from '../../../state/state';
import ConfirmacionWhatsAppModal from '../../../components/ConfirmacionWhatsAppModal';

export default function CitaDetalle({ cita: citaInicial }){
    const [cita, setCita] = useState(citaInicial);
    const [loading, setLoading] = useState(false);
    const [consultorioId] = useAtom(consultorioIdAtom);
    const [openWhatsAppModal, setOpenWhatsAppModal] = useState(false);
    console.log(cita);
    const ESTADOS_CITA = {
        0: { label: 'Agendada', color: 'warning' },
        1: { label: 'Confirmada', color: 'success' },
        2: { label: 'Completada', color: 'error' }
    };

    const getInitials = (nombre, apellido) => {
        return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
    };

    const handleConfirmarCita = async () => {
        try {
            setLoading(true);
            const response = await ConfirmarCita(cita.id, consultorioId);
            setCita(response);
            setOpenWhatsAppModal(true);
        } catch (error) {
            console.error('Error al confirmar la cita:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleIniciarCita = () => {
        // Aquí irá la lógica para iniciar la cita
        console.log('Iniciando cita...');
    };

    const handleCloseWhatsAppModal = () => {
        setOpenWhatsAppModal(false);
    };

    return (
        <>
            <Paper
                key={cita.id}
                elevation={1}
                sx={{
                    p: { xs: 1.5, sm: 2 },
                    mb: 2,
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: 3,
                    }
                }}
            >
                <Box sx={{ 
                    display: 'flex', 
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    gap: { xs: 1, sm: 2 },
                    mb: 1.5
                }}>
                    <Avatar 
                        sx={{ 
                            bgcolor: 'primary.main',
                            width: { xs: 35, sm: 40 },
                            height: { xs: 35, sm: 40 }
                        }}
                    >
                        {getInitials(cita.pacienteNombres, cita.pacienteApellidos)}
                    </Avatar>
                    <Box sx={{ flex: 1, width: '100%' }}>
                        <Box sx={{ 
                            display: 'flex', 
                            flexDirection: { xs: 'column', sm: 'row' },
                            justifyContent: 'space-between',
                            alignItems: { xs: 'flex-start', sm: 'center' },
                            gap: { xs: 1, sm: 0 },
                            mb: 1
                        }}>
                            <Typography 
                                variant="h6" 
                                sx={{ 
                                    fontWeight: 500,
                                    fontSize: { xs: '1rem', sm: '1.25rem' }
                                }}
                            >
                                {cita.pacienteNombres} {cita.pacienteApellidos}
                            </Typography>
                            <Chip
                                icon={<AccessTime fontSize="small" />}
                                label={`${dayjs(cita.horaInicio, 'HH:mm:ss').format('HH:mm')} - ${dayjs(cita.horaFin, 'HH:mm:ss').format('HH:mm')}`}
                                variant="outlined"
                                color="primary"
                                size="small"
                                sx={{ 
                                    borderRadius: '16px',
                                    '& .MuiChip-icon': {
                                        color: 'primary.main',
                                    },
                                    fontWeight: 500,
                                    px: 1,
                                    maxWidth: '100%'
                                }}
                            />
                        </Box>
                        <Box sx={{ 
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            width: '100%',
                            justifyContent: 'space-between',
                            flexDirection: { xs: 'column', sm: 'row' }
                        }}>
                            <Box sx={{ 
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1
                            }}>
                                <Chip 
                                    label={ESTADOS_CITA[cita.estado]?.label || 'Desconocido'}
                                    color={ESTADOS_CITA[cita.estado]?.color || 'default'}
                                    size="small"
                                    sx={{ height: 24 }}
                                />
                            </Box>
                            <Box sx={{ 
                                display: 'flex',
                                gap: 1,
                                width: { xs: '100%', sm: 'auto' }
                            }}>
                                {cita.estado === 0 && (
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        startIcon={<CheckCircle />}
                                        onClick={handleConfirmarCita}
                                        disabled={loading}
                                        sx={{ flex: { xs: 1, sm: 'none' } }}
                                    >
                                        Confirmar
                                    </Button>
                                )}
                                {cita.estado === 1 && (
                                    <Button
                                        variant="contained"
                                        color="success"
                                        startIcon={<PlayArrow />}
                                        onClick={handleIniciarCita}
                                        sx={{ flex: { xs: 1, sm: 'none' } }}
                                    >
                                        Iniciar Cita
                                    </Button>
                                )}
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Paper>
            <ConfirmacionWhatsAppModal 
                open={openWhatsAppModal}
                onClose={handleCloseWhatsAppModal}
                paciente={`${cita.pacienteNombres} ${cita.pacienteApellidos}`}
                fecha={dayjs(cita.fecha).format('DD/MM/YYYY')}
                hora={dayjs(cita.horaInicio, 'HH:mm:ss').format('HH:mm')}
                telefono={cita.telefono}
            />
        </>
    )
}