import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Alert, TextField, Button, Box, Typography, Snackbar, Grid, Paper, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { CreateConsulta } from '../../services/Consulta/CreateConsulta';
import { GetPaciente } from '../../services/Paciente/GetPaciente';
import AddIcon from '@mui/icons-material/Add';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../state/state'

const CrearConsulta = () => {
  const [consultorioId] = useAtom(consultorioIdAtom)
  const { pacienteId } = useParams();
  const navigate = useNavigate();
  const fechaHoy = new Date().toISOString().split('T')[0];
  const [paciente, setPaciente] = useState(null);
  const [consulta, setConsulta] = useState({
    pacienteId: pacienteId,
    fecha: fechaHoy,
    motivo: '',
    antecedentes: '',
    sintomas: '',
    examenFisico: '',
    diagnostico: '',
    tratamiento: '',
    fechaProximaConsulta: null,
    medicamentosRecetados: [{ nombre: '', dosis: '', frecuencia: '', duracion: '', instrucciones: '', recetadoPorMedico: true }]
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  useEffect(() => {
    const fetchPaciente = async () => {
      const resultado = await GetPaciente(pacienteId, consultorioId);
      if (resultado) {
        setPaciente(resultado);
      } else {
        setSnackbarMessage('Error al obtener datos del paciente');
        setSnackbarSeverity('error');
        setOpenSnackbar(true);
      }
    };

    fetchPaciente();
  }, [pacienteId]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setConsulta({ ...consulta, [name]: value === '' ? null : value });
  };

  const handleMedicamentoChange = (index, event) => {
    const { name, value } = event.target;
    const newMedicamentos = [...consulta.medicamentosRecetados];
    newMedicamentos[index] = { ...newMedicamentos[index], [name]: value, recetadoPorMedico: true };
    setConsulta({ ...consulta, medicamentosRecetados: newMedicamentos });
  };

  const addMedicamento = () => {
    setConsulta({
      ...consulta,
      medicamentosRecetados: [...consulta.medicamentosRecetados, { nombre: '', dosis: '', frecuencia: '', duracion: '', instrucciones: '', recetadoPorMedico: true }]
    });
  };

  const removeMedicamento = (index) => {
    const newMedicamentos = consulta.medicamentosRecetados.filter((_, i) => i !== index);
    setConsulta({ ...consulta, medicamentosRecetados: newMedicamentos });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const consultaId = await CreateConsulta(consulta, consultorioId);
      setSnackbarMessage('Consulta creada con éxito');
      setSnackbarSeverity('success');
      setOpenSnackbar(true);
      // Redirigir a la página de detalles de la consulta
      navigate(`/consulta/${consultaId}`);
    } catch (error) {
      setSnackbarMessage('Error al crear la consulta: ' + (error.response?.data || error.message));
      setSnackbarSeverity('error');
      setOpenSnackbar(true);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 800, margin: 'auto', mt: 4, p: 2 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Crear Nueva Consulta
      </Typography>
      
      {paciente && (
        <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Información del Paciente
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography><strong>Nombre:</strong> {paciente.nombres} {paciente.apellidos}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography><strong>{paciente.tipoDocumento}:</strong> {paciente.documento}</Typography>
            </Grid>
          </Grid>
        </Paper>
      )}

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            margin="normal"
            label="Fecha"
            name="fecha"
            type="date"
            value={consulta.fecha}
            onChange={handleInputChange}
            InputLabelProps={{
              shrink: true,
            }}
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            margin="normal"
            label="Fecha Próxima Consulta"
            name="fechaProximaConsulta"
            type="date"
            value={consulta.fechaProximaConsulta || ''}
            onChange={handleInputChange}
            InputLabelProps={{
              shrink: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            margin="normal"
            label="Motivo"
            name="motivo"
            value={consulta.motivo}
            onChange={handleInputChange}
            multiline
            rows={3}
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            margin="normal"
            label="Antecedentes"
            name="antecedentes"
            value={consulta.antecedentes}
            onChange={handleInputChange}
            multiline
            rows={3}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            margin="normal"
            label="Síntomas"
            name="sintomas"
            value={consulta.sintomas}
            onChange={handleInputChange}
            multiline
            rows={3}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            margin="normal"
            label="Examen Físico"
            name="examenFisico"
            value={consulta.examenFisico}
            onChange={handleInputChange}
            multiline
            rows={3}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            margin="normal"
            label="Diagnóstico"
            name="diagnostico"
            value={consulta.diagnostico}
            onChange={handleInputChange}
            multiline
            rows={3}
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            margin="normal"
            label="Tratamiento"
            name="tratamiento"
            value={consulta.tratamiento}
            onChange={handleInputChange}
            multiline
            rows={3}
            required
          />
        </Grid>
      </Grid>
      
      <Typography variant="h6" component="h2" gutterBottom sx={{ mt: 4, mb: 2 }}>
        Medicamentos Recetados
      </Typography>
      {consulta.medicamentosRecetados.map((medicamento, index) => (
        <Paper key={index} elevation={2} sx={{ mb: 3, p: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={11}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Nombre del Medicamento"
                    name="nombre"
                    value={medicamento.nombre}
                    onChange={(e) => handleMedicamentoChange(index, e)}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Dosis"
                    name="dosis"
                    value={medicamento.dosis}
                    onChange={(e) => handleMedicamentoChange(index, e)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Frecuencia"
                    name="frecuencia"
                    value={medicamento.frecuencia}
                    onChange={(e) => handleMedicamentoChange(index, e)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Duración"
                    name="duracion"
                    value={medicamento.duracion}
                    onChange={(e) => handleMedicamentoChange(index, e)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Instrucciones"
                    name="instrucciones"
                    value={medicamento.instrucciones}
                    onChange={(e) => handleMedicamentoChange(index, e)}
                    multiline
                    rows={2}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={1}>
              <IconButton 
                onClick={() => removeMedicamento(index)} 
                color="error" 
                aria-label="eliminar medicamento"
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </Paper>
      ))}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2, mb: 4 }}>
        <Button 
          onClick={addMedicamento} 
          variant="outlined" 
          startIcon={<AddIcon />}
          size="large"
        >
          Agregar Medicamento
        </Button>
      </Box>
      
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <Button type="submit" variant="contained" color="primary" size="large">
          Crear Consulta
        </Button>
      </Box>
      
      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert onClose={() => setOpenSnackbar(false)} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CrearConsulta;
