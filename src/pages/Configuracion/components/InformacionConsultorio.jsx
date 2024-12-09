import { useState, useEffect } from 'react';
import { Box, TextField, Button, Grid, Typography, Alert, Snackbar, CircularProgress } from '@mui/material';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../../state/state';
import { getInformacionConsultorio, setInformacionConsultorio } from '../../../services/InformacionConsultorio/InformacionConsultorio';
import { getMedico, upsertMedico } from '../../../services/Medico/Medico';

const InformacionConsultorio = () => {
    const [consultorioId] = useAtom(consultorioIdAtom);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');
    const [informacion, setInformacion] = useState({
        duracionCita: '',
        direccion1: '',
        direccion2: ''
    });
    const [medico, setMedico] = useState({
        nombre: '',
        especialidad: '',
        cmp: ''
    });

    const convertTimeSpanToMinutes = (timeSpan) => {
        if (!timeSpan) return '';
        const [hours, minutes] = timeSpan.split(':');
        return parseInt(hours) * 60 + parseInt(minutes);
    };

    const formatTimeSpan = (minutes) => {
        if (!minutes) return null;
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return `${hours.toString().padStart(2, '0')}:${remainingMinutes.toString().padStart(2, '0')}:00`;
    };

    useEffect(() => {
        const fetchInformacionConsultorio = async () => {
            try {
                const infoResponse = await getInformacionConsultorio(consultorioId);
                if (infoResponse) {
                    setInformacion({
                        duracionCita: convertTimeSpanToMinutes(infoResponse.duracionCita) || '',
                        direccion1: infoResponse.direccion1 || '',
                        direccion2: infoResponse.direccion2 || ''
                    });
                }
            } catch (error) {
                mostrarSnackbar('Error al cargar la información del consultorio', 'error');
                console.error('Error al cargar información del consultorio:', error);
            }
        };

        const fetchInformacionMedico = async () => {
            try {
                const medicoResponse = await getMedico(consultorioId);
                if (medicoResponse) {
                    setMedico({
                        nombre: medicoResponse.nombre || '',
                        especialidad: medicoResponse.especialidad || '',
                        cmp: medicoResponse.cmp || ''
                    });
                }
            } catch (error) {
                mostrarSnackbar('Error al cargar la información del médico', 'error');
                console.error('Error al cargar información del médico:', error);
            }
        };

        const fetchData = async () => {
            setLoading(true);
            await Promise.all([
                fetchInformacionConsultorio(),
                fetchInformacionMedico()
            ]);
            setLoading(false);
        };

        fetchData();
    }, [consultorioId]);

    const handleInformacionChange = (event) => {
        setInformacion({
            ...informacion,
            [event.target.name]: event.target.value
        });
    };

    const handleMedicoChange = (event) => {
        setMedico({
            ...medico,
            [event.target.name]: event.target.value
        });
    };

    const mostrarSnackbar = (mensaje, severidad) => {
        setSnackbarMessage(mensaje);
        setSnackbarSeverity(severidad);
        setOpenSnackbar(true);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        let hasError = false;
        setSaving(true);

        try {
            const informacionToSend = {
                ...informacion,
                duracionCita: formatTimeSpan(informacion.duracionCita)
            };
            await setInformacionConsultorio(informacionToSend, consultorioId);
        } catch (error) {
            hasError = true;
            mostrarSnackbar('Error al actualizar la información del consultorio', 'error');
            console.error('Error al actualizar información del consultorio:', error);
        }

        try {
            await upsertMedico(medico, consultorioId);
        } catch (error) {
            hasError = true;
            mostrarSnackbar('Error al actualizar la información del médico', 'error');
            console.error('Error al actualizar información del médico:', error);
        }

        setSaving(false);
        if (!hasError) {
            mostrarSnackbar('Información actualizada con éxito', 'success');
        }
    };

    if (loading) {
        return (
            <Box 
                display="flex" 
                justifyContent="center" 
                alignItems="center" 
                minHeight="400px"
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>
                        Información del Médico
                    </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Nombre del Médico"
                        name="nombre"
                        value={medico.nombre}
                        onChange={handleMedicoChange}
                        required
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Especialidad"
                        name="especialidad"
                        value={medico.especialidad}
                        onChange={handleMedicoChange}
                        required
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="CMP"
                        name="cmp"
                        value={medico.cmp}
                        onChange={handleMedicoChange}
                        required
                    />
                </Grid>

                <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                        Información del Consultorio
                    </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        fullWidth
                        label="Duración de Cita (minutos)"
                        name="duracionCita"
                        type="number"
                        value={informacion.duracionCita}
                        onChange={handleInformacionChange}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Dirección Línea 1"
                        name="direccion1"
                        value={informacion.direccion1}
                        onChange={handleInformacionChange}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Dirección Línea 2"
                        name="direccion2"
                        value={informacion.direccion2}
                        onChange={handleInformacionChange}
                    />
                </Grid>
                <Grid item xs={12}>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={saving}
                        sx={{ mt: 2 }}
                    >
                        {saving ? (
                            <>
                                <CircularProgress 
                                    size={24} 
                                    color="inherit" 
                                    sx={{ mr: 1 }} 
                                />
                                Guardando...
                            </>
                        ) : (
                            'Guardar Cambios'
                        )}
                    </Button>
                </Grid>
            </Grid>

            <Snackbar
                open={openSnackbar}
                autoHideDuration={6000}
                onClose={() => setOpenSnackbar(false)}
            >
                <Alert
                    onClose={() => setOpenSnackbar(false)}
                    severity={snackbarSeverity}
                    sx={{ width: '100%' }}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default InformacionConsultorio; 