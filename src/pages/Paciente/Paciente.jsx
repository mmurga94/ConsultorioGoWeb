import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { GetPaciente } from '../../services/Paciente/GetPaciente';
import { GetAlergiasByPacienteId } from '../../services/Alergia/GetAlergiasByPacienteId';
import EditarPaciente from './UpdatePaciente/EditarPaciente';
import ConsultaItem from './ConsultaItem/ConsultaItem';
import AgregarAlergiaModal from './AgregarAlergiaModal/AgregarAlergiaModal';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../state/state';
import { 
  Card, 
  CardContent, 
  Typography, 
  Grid, 
  Button,
  Avatar, 
  Box,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import { 
  Person, 
  Assignment, 
  Wc, 
  Phone, 
  Email, 
  Cake,
  CalendarToday,
  Edit,
  AddCircle,
  LocalHospital
} from '@mui/icons-material';

const Paciente = () => {
    const [consultorioId] = useAtom(consultorioIdAtom);
    const [paciente, setPaciente] = useState(null);
    const [consultas, setConsultas] = useState([]);
    const [alergias, setAlergias] = useState([]);
    const [openEdit, setOpenEdit] = useState(false);
    const [openAgregarAlergia, setOpenAgregarAlergia] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();

    const fetchAlergias = async () => {
        const alergiasResultado = await GetAlergiasByPacienteId(id, consultorioId);
        setAlergias(alergiasResultado);
    };

    useEffect(() => {
        const fetchData = async () => {
            const pacienteResultado = await GetPaciente(id, consultorioId);
            if (pacienteResultado) {
                setPaciente(pacienteResultado);
                setConsultas(pacienteResultado.consultas);
                await fetchAlergias();
            } else {
                alert('No se encontró el paciente');
            }
        };

        fetchData();
    }, [id]);

    const formatDate = (date) => {
        const [year, month, day] = date.split('-');
        const parsedDate = new Date(year, month - 1, day);
        return isNaN(parsedDate.getTime()) ? 'Fecha inválida' : parsedDate.toLocaleDateString();
    };

    const handleOpenEdit = () => setOpenEdit(true);
    const handleCloseEdit = () => setOpenEdit(false);
    const handleUpdatePaciente = (updatedPaciente) => setPaciente(updatedPaciente);
    const handleCreateConsulta = () => navigate(`/crear-consulta/${id}`);
    const handleAddAlergia = () => setOpenAgregarAlergia(true);
    const handleCloseAgregarAlergia = () => setOpenAgregarAlergia(false);
    const handleAlergiaAdded = () => {
        fetchAlergias();
    };

    if (!paciente) return <Typography>Cargando...</Typography>;

    return (
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
            <Grid container spacing={{ xs: 2, md: 3 }}>
                <Grid item xs={12} lg={6}>
                    <Card sx={{ mb: { xs: 2, md: 3 } }}>
                        <CardContent>
                            <Box display="flex" 
                                flexDirection={{ xs: 'column', sm: 'row' }}
                                justifyContent="space-between" 
                                alignItems="center" 
                                gap={2}
                                mb={3}
                            >
                                <Box display="flex" 
                                    flexDirection={{ xs: 'column', sm: 'row' }}
                                    alignItems="center"
                                    gap={2}
                                >
                                    <Avatar sx={{ 
                                        width: { xs: 80, sm: 100 }, 
                                        height: { xs: 80, sm: 100 },
                                        bgcolor: 'primary.main' 
                                    }}>
                                        <Person sx={{ fontSize: { xs: 40, sm: 60 } }} />
                                    </Avatar>
                                    <Typography variant="h4" 
                                        component="div" 
                                        sx={{ 
                                            fontSize: { xs: '1.5rem', sm: '2rem' },
                                            textAlign: { xs: 'center', sm: 'left' }
                                        }}
                                    >
                                        {paciente.nombres} {paciente.apellidos}
                                    </Typography>
                                </Box>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    startIcon={<Edit />}
                                    onClick={handleOpenEdit}
                                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                                >
                                    Editar
                                </Button>
                            </Box>
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                    <Box display="flex" alignItems="center">
                                        <Assignment sx={{ mr: 1, color: 'primary.main' }} />
                                        <Typography variant="body1">
                                            {paciente.tipoDocumento}: {paciente.documento}
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Box display="flex" alignItems="center">
                                        <Wc sx={{ mr: 1, color: 'primary.main' }} />
                                        <Typography variant="body1">
                                            {paciente.sexo}
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Box display="flex" alignItems="center">
                                        <Phone sx={{ mr: 1, color: 'primary.main' }} />
                                        <Typography variant="body1">
                                            {paciente.telefono || 'N/A'}
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Box display="flex" alignItems="center">
                                        <Email sx={{ mr: 1, color: 'primary.main' }} />
                                        <Typography variant="body1">
                                            {paciente.correo || 'N/A'}
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Box display="flex" alignItems="center">
                                        <Cake sx={{ mr: 1, color: 'primary.main' }} />
                                        <Typography variant="body1">
                                            {formatDate(paciente.fechaNacimiento)}
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Box display="flex" alignItems="center">
                                        <CalendarToday sx={{ mr: 1, color: 'primary.main' }} />
                                        <Typography variant="body1">
                                            {paciente.edad} años
                                        </Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent>
                            <Box display="flex" 
                                flexDirection={{ xs: 'column', sm: 'row' }}
                                justifyContent="space-between" 
                                alignItems={{ xs: 'stretch', sm: 'center' }}
                                gap={2}
                                mb={2}
                            >
                                <Typography variant="h5" component="div">
                                    Alergias
                                </Typography>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    startIcon={<AddCircle />}
                                    onClick={handleAddAlergia}
                                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                                >
                                    Agregar Alergia
                                </Button>
                            </Box>
                            <List>
                                {alergias.map((alergia, index) => (
                                    <React.Fragment key={alergia.id}>
                                        <ListItem>
                                            <ListItemText primary={alergia.descripcion} />
                                        </ListItem>
                                        {index < alergias.length - 1 && <Divider />}
                                    </React.Fragment>
                                ))}
                            </List>
                            {alergias.length === 0 && (
                                <Typography variant="body2" color="textSecondary">
                                    No se han registrado alergias para este paciente.
                                </Typography>
                            )}
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} lg={6}>
                    <Card>
                        <CardContent>
                            <Box display="flex" 
                                flexDirection={{ xs: 'column', sm: 'row' }}
                                justifyContent="space-between" 
                                alignItems={{ xs: 'stretch', sm: 'center' }}
                                gap={2}
                                mb={2}
                            >
                                <Typography variant="h5" component="div">
                                    Consultas
                                </Typography>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    startIcon={<LocalHospital />}
                                    onClick={handleCreateConsulta}
                                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                                >
                                    Nueva Consulta
                                </Button>
                            </Box>
                            <List>
                                {consultas.map((consulta, index) => (
                                    <React.Fragment key={consulta.id}>
                                        <ConsultaItem consulta={consulta} />
                                        {index < consultas.length - 1 && <Divider />}
                                    </React.Fragment>
                                ))}
                            </List>
                            {consultas.length === 0 && (
                                <Typography variant="body2" color="textSecondary">
                                    No hay consultas registradas para este paciente.
                                </Typography>
                            )}
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
            <EditarPaciente
                open={openEdit}
                onClose={handleCloseEdit}
                onUpdate={handleUpdatePaciente}
            />
            <AgregarAlergiaModal
                open={openAgregarAlergia}
                onClose={handleCloseAgregarAlergia}
                pacienteId={id}
                onAlergiaAdded={handleAlergiaAdded}
            />
        </Box>
    );
};

export default Paciente;
