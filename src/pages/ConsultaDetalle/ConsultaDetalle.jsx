import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { GetConsultaById } from '../../services/Consulta/GetConsultaById';
import { GetConsultaPdf } from '../../services/Consulta/GetConsultaPdf';
import { useNotification } from '../../context/NotificationContext';
import {
    Typography,
    List,
    ListItem,
    ListItemText,
    Divider,
    Button,
    Box,
    Paper,
    Grid,
    Chip
} from '@mui/material';
import { ArrowBack, Event, Description, Healing, LocalHospital, Assignment, DateRange, CloudDownload } from '@mui/icons-material';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../state/state'

const ConsultaDetalle = () => {
    const [consultorioId] = useAtom(consultorioIdAtom)
    const [consulta, setConsulta] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();
    const { showNotification } = useNotification();

    useEffect(() => {
        const fetchConsulta = async () => {
            try {
                const resultado = await GetConsultaById(id, consultorioId);
                if (resultado) {
                    setConsulta(resultado);
                } else {
                    showNotification('No se pudo obtener los detalles de la consulta', 'error');
                }
            } catch (error) {
                showNotification('Error al cargar la consulta: ' + (error.response?.data || error.message), 'error');
            }
        };

        fetchConsulta();
    }, [id, consultorioId, showNotification]);

    if (!consulta) return <Typography>Cargando...</Typography>;

    const formatDate = (date) => {
        return new Date(date).toLocaleString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const TextWithLineBreaks = ({ text, ...props }) => (
        <Typography {...props} style={{ whiteSpace: 'pre-wrap' }}>
            {text}
        </Typography>
    );

    const handleDownloadPdf = async () => {
        try {
            const pdfBlob = await GetConsultaPdf(id, consultorioId);
            const url = window.URL.createObjectURL(new Blob([pdfBlob]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Consulta_${id}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            showNotification('PDF descargado con éxito', 'success');
        } catch (error) {
            showNotification('Error al descargar el PDF: ' + error.message, 'error');
        }
    };

    return (
        <Box sx={{
            p: { xs: 2, sm: 3 },
            width: '100%',
            overflowX: 'hidden'
        }}>
            <Box sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 2,
                mb: 2
            }}>
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(`/paciente/${consulta.pacienteId}`)}
                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                >
                    Volver
                </Button>
                <Button
                    startIcon={<CloudDownload />}
                    onClick={handleDownloadPdf}
                    variant="contained"
                    color="primary"
                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                >
                    Descargar PDF
                </Button>
            </Box>

            <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 } }}>
                <Typography variant="h4" gutterBottom sx={{
                    fontSize: { xs: '1.5rem', sm: '2rem' }
                }}>
                    Detalles de la Consulta
                </Typography>

                <Grid container spacing={{ xs: 2, md: 3 }}>
                    <Grid item xs={12} md={6}>
                        <Box sx={{
                            display: 'flex',
                            alignItems: { xs: 'flex-start', sm: 'center' },
                            mb: 2,
                            flexDirection: { xs: 'column', sm: 'row' }
                        }}>
                            <Event sx={{ mr: { xs: 0, sm: 1 }, mb: { xs: 1, sm: 0 }, color: 'primary.main' }} />
                            <Typography variant="h6" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                                Fecha: {formatDate(consulta.fecha)}
                            </Typography>
                        </Box>

                        {[
                            { icon: <Description />, title: 'Motivo', content: consulta.motivo },
                            { icon: <Assignment />, title: 'Antecedentes', content: consulta.antecedentes },
                            { icon: <Healing />, title: 'Síntomas', content: consulta.sintomas }
                        ].map((item, index) => (
                            <Box key={index} sx={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                mb: 2,
                                gap: { xs: 1, sm: 2 }
                            }}>
                                {React.cloneElement(item.icon, { sx: { color: 'primary.main', mt: 0.5 } })}
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="body1"><strong>{item.title}:</strong></Typography>
                                    <TextWithLineBreaks text={item.content} variant="body1" />
                                </Box>
                            </Box>
                        ))}
                    </Grid>

                    <Grid item xs={12} md={6}>
                        {[
                            { icon: <LocalHospital />, title: 'Examen Físico', content: consulta.examenFisico },
                            { icon: <Assignment />, title: 'Diagnóstico', content: consulta.diagnostico },
                            { icon: <Healing />, title: 'Tratamiento', content: consulta.tratamiento }
                        ].map((item, index) => (
                            <Box key={index} sx={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                mb: 2,
                                gap: { xs: 1, sm: 2 }
                            }}>
                                {React.cloneElement(item.icon, { sx: { color: 'primary.main', mt: 0.5 } })}
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="body1"><strong>{item.title}:</strong></Typography>
                                    <TextWithLineBreaks text={item.content} variant="body1" />
                                </Box>
                            </Box>
                        ))}

                        {consulta.fechaProximaConsulta && (
                            <Box sx={{
                                display: 'flex',
                                alignItems: { xs: 'flex-start', sm: 'center' },
                                mb: 2,
                                flexDirection: { xs: 'column', sm: 'row' },
                                gap: { xs: 1, sm: 2 }
                            }}>
                                <DateRange sx={{ color: 'primary.main' }} />
                                <Typography variant="body1">
                                    <strong>Próxima Consulta:</strong> {formatDate(consulta.fechaProximaConsulta)}
                                </Typography>
                            </Box>
                        )}
                    </Grid>
                </Grid>

                <Divider sx={{ my: { xs: 2, sm: 3 } }} />

                <Typography variant="h5" sx={{
                    mb: 2,
                    fontSize: { xs: '1.25rem', sm: '1.5rem' }
                }}>
                    Medicamentos Recetados
                </Typography>

                <List sx={{ width: '100%' }}>
                    {consulta.medicamentosRecetados.map((medicamento, index) => (
                        <React.Fragment key={medicamento.id}>
                            <ListItem sx={{
                                flexDirection: 'column',
                                alignItems: 'stretch',
                                py: { xs: 2, sm: 1 }
                            }}>
                                <ListItemText
                                    primary={
                                        <Box sx={{
                                            display: 'flex',
                                            flexDirection: { xs: 'column', sm: 'row' },
                                            alignItems: { xs: 'flex-start', sm: 'center' },
                                            gap: { xs: 1, sm: 2 },
                                            mb: 1
                                        }}>
                                            <Typography variant="h6" sx={{
                                                fontSize: { xs: '1rem', sm: '1.25rem' }
                                            }}>
                                                {medicamento.nombre}
                                            </Typography>
                                            <Chip
                                                label={medicamento.recetadoPorMedico ? "Recetado por médico" : "Automedicación"}
                                                color={medicamento.recetadoPorMedico ? "primary" : "secondary"}
                                                size="small"
                                                sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }}
                                            />
                                        </Box>
                                    }
                                    secondary={
                                        <Grid container spacing={2}>
                                            <Grid item xs={12} sm={6}>
                                                <Typography variant="body2" sx={{ mb: 0.5 }}>
                                                    <strong>Dosis:</strong> {medicamento.dosis}
                                                </Typography>
                                                <Typography variant="body2" sx={{ mb: 0.5 }}>
                                                    <strong>Frecuencia:</strong> {medicamento.frecuencia}
                                                </Typography>
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <Typography variant="body2" sx={{ mb: 0.5 }}>
                                                    <strong>Duración:</strong> {medicamento.duracion}
                                                </Typography>
                                                <TextWithLineBreaks
                                                    text={`Instrucciones: ${medicamento.instrucciones}`}
                                                    variant="body2"
                                                />
                                            </Grid>
                                        </Grid>
                                    }
                                />
                            </ListItem>
                            {index < consulta.medicamentosRecetados.length - 1 && <Divider />}
                        </React.Fragment>
                    ))}
                </List>
            </Paper>
        </Box>
    );
};

export default ConsultaDetalle;
