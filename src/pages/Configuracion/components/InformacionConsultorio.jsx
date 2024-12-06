import { useState, useEffect } from 'react';
import { Box, Typography, TextField, Button, Alert, Snackbar, Divider } from '@mui/material';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../../state/state';
import { getInformacionConsultorio, setInformacionConsultorio } from '../../../services/InformacionConsultorio/InformacionConsultorio';
import { getCitasPublicUrl, setCitasPublicUrl } from '../../../services/Consultorio/CitasPublicUrl';

const InformacionConsultorio = () => {
    const [consultorioId] = useAtom(consultorioIdAtom);
    const [duracionCita, setDuracionCita] = useState('');
    const [citasUrl, setCitasUrl] = useState('');
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [snackbarSeverity, setSnackbarSeverity] = useState('success');

    useEffect(() => {
        cargarInformacion();
    }, []);

    const cargarInformacion = async () => {
        try {
            const info = await getInformacionConsultorio(consultorioId);
            if (info.duracionCita) {
                const [hours, minutes] = info.duracionCita.split(':');
                setDuracionCita(`${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`);
            }
            
            const urlInfo = await getCitasPublicUrl(consultorioId);
            if (urlInfo) {
                setCitasUrl(urlInfo);
            }
        } catch (error) {
            mostrarMensaje('Error al cargar la información', 'error');
        }
    };

    const mostrarMensaje = (mensaje, severidad) => {
        setSnackbarMessage(mensaje);
        setSnackbarSeverity(severidad);
        setOpenSnackbar(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await setInformacionConsultorio({
                 
                    duracionCita: duracionCita + ':00'
                
            }, consultorioId);
            mostrarMensaje('Información del consultorio actualizada con éxito', 'success');
        } catch (error) {
            mostrarMensaje('Error al actualizar la información del consultorio', 'error');
        }
    };

    const handleUrlSubmit = async (e) => {
        e.preventDefault();
        try {
            await setCitasPublicUrl(citasUrl, consultorioId);
            mostrarMensaje('URL de agendamiento actualizada con éxito', 'success');
        } catch (error) {
            mostrarMensaje('Error al actualizar la URL de agendamiento', 'error');
        }
    };

    return (
        <>
            <Typography variant="h5" gutterBottom>
                Información del Consultorio
            </Typography>
            
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, mb: 4 }}>
                <TextField
                    fullWidth
                    label="Duración de la Cita"
                    type="time"
                    value={duracionCita}
                    onChange={(e) => setDuracionCita(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    sx={{ mb: 2 }}
                    required
                />
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                >
                    Guardar Duración
                </Button>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Typography variant="h6" gutterBottom>
                URL de Agendamiento de Citas
            </Typography>

            <Box component="form" onSubmit={handleUrlSubmit} sx={{ mt: 2 }}>
                <TextField
                    fullWidth
                    label="URL para agendamiento público"
                    value={citasUrl}
                    onChange={(e) => setCitasUrl(e.target.value)}
                    helperText="Esta URL será utilizada para que los pacientes agenden citas"
                    sx={{ mb: 2 }}
                    required
                />
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                >
                    Guardar URL
                </Button>
            </Box>

            <Snackbar
                open={openSnackbar}
                autoHideDuration={6000}
                onClose={() => setOpenSnackbar(false)}
            >
                <Alert onClose={() => setOpenSnackbar(false)} severity={snackbarSeverity}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </>
    );
};

export default InformacionConsultorio; 