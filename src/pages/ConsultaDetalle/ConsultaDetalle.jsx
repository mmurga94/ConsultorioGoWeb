import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { GetConsultaById } from '../../services/Consulta/GetConsultaById';
import { GetConsultaPdf } from '../../services/Consulta/GetConsultaPdf';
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

    useEffect(() => {
        const fetchConsulta = async () => {
            const resultado = await GetConsultaById(id, consultorioId);
            if (resultado) {
                setConsulta(resultado);
            } else {
                alert('No se pudo obtener los detalles de la consulta');
            }
        };

        fetchConsulta();
    }, [id]);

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
        } catch (error) {
            alert('Error al descargar el PDF de la consulta');
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            <Button
                startIcon={<ArrowBack />}
                onClick={() => navigate(`/paciente/${consulta.pacienteId}`)}
                sx={{ mb: 2 }}
            >
                Volver
            </Button>
            <Button
                startIcon={<CloudDownload />}
                onClick={handleDownloadPdf}
                variant="contained"
                color="primary"
                sx={{ ml: 2, mb: 2 }}
            >
                Descargar PDF
            </Button>
            <Paper elevation={3} sx={{ p: 3 }}>
                <Typography variant="h4" gutterBottom>Detalles de la Consulta</Typography>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Box display="flex" alignItems="center" mb={2}>
                            <Event sx={{ mr: 1, color: 'primary.main' }} />
                            <Typography variant="h6">Fecha: {formatDate(consulta.fecha)}</Typography>
                        </Box>
                        <Box display="flex" alignItems="flex-start" mb={2}>
                            <Description sx={{ mr: 1, color: 'primary.main', mt: 0.5 }} />
                            <Box>
                                <Typography variant="body1"><strong>Motivo:</strong></Typography>
                                <TextWithLineBreaks text={consulta.motivo} variant="body1" />
                            </Box>
                        </Box>
                        <Box display="flex" alignItems="flex-start" mb={2}>
                            <Assignment sx={{ mr: 1, color: 'primary.main', mt: 0.5 }} />
                            <Box>
                                <Typography variant="body1"><strong>Antecedentes:</strong></Typography>
                                <TextWithLineBreaks text={consulta.antecedentes} variant="body1" />
                            </Box>
                        </Box>
                        <Box display="flex" alignItems="flex-start" mb={2}>
                            <Healing sx={{ mr: 1, color: 'primary.main', mt: 0.5 }} />
                            <Box>
                                <Typography variant="body1"><strong>Síntomas:</strong></Typography>
                                <TextWithLineBreaks text={consulta.sintomas} variant="body1" />
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Box display="flex" alignItems="flex-start" mb={2}>
                            <LocalHospital sx={{ mr: 1, color: 'primary.main', mt: 0.5 }} />
                            <Box>
                                <Typography variant="body1"><strong>Examen Físico:</strong></Typography>
                                <TextWithLineBreaks text={consulta.examenFisico} variant="body1" />
                            </Box>
                        </Box>
                        <Box display="flex" alignItems="flex-start" mb={2}>
                            <Assignment sx={{ mr: 1, color: 'primary.main', mt: 0.5 }} />
                            <Box>
                                <Typography variant="body1"><strong>Diagnóstico:</strong></Typography>
                                <TextWithLineBreaks text={consulta.diagnostico} variant="body1" />
                            </Box>
                        </Box>
                        <Box display="flex" alignItems="flex-start" mb={2}>
                            <Healing sx={{ mr: 1, color: 'primary.main', mt: 0.5 }} />
                            <Box>
                                <Typography variant="body1"><strong>Tratamiento:</strong></Typography>
                                <TextWithLineBreaks text={consulta.tratamiento} variant="body1" />
                            </Box>
                        </Box>
                        {consulta.fechaProximaConsulta && (
                            <Box display="flex" alignItems="center" mb={2}>
                                <DateRange sx={{ mr: 1, color: 'primary.main' }} />
                                <Typography variant="body1">
                                    <strong>Próxima Consulta:</strong> {formatDate(consulta.fechaProximaConsulta)}
                                </Typography>
                            </Box>
                        )}
                    </Grid>
                </Grid>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h5" sx={{ mb: 2 }}>Medicamentos Recetados</Typography>
                <List>
                    {consulta.medicamentosRecetados.map((medicamento, index) => (
                        <React.Fragment key={medicamento.id}>
                            <ListItem>
                                <ListItemText
                                    primary={
                                        <Typography variant="h6">
                                            {medicamento.nombre}
                                            <Chip 
                                                label={medicamento.recetadoPorMedico ? "Recetado por médico" : "Automedicación"}
                                                color={medicamento.recetadoPorMedico ? "primary" : "secondary"}
                                                size="small"
                                                sx={{ ml: 1 }}
                                            />
                                        </Typography>
                                    }
                                    secondary={
                                        <Grid container spacing={1}>
                                            <Grid item xs={12} sm={6}>
                                                <Typography variant="body2"><strong>Dosis:</strong> {medicamento.dosis}</Typography>
                                                <Typography variant="body2"><strong>Frecuencia:</strong> {medicamento.frecuencia}</Typography>
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <Typography variant="body2"><strong>Duración:</strong> {medicamento.duracion}</Typography>
                                                <TextWithLineBreaks text={`Instrucciones: ${medicamento.instrucciones}`} variant="body2" />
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
