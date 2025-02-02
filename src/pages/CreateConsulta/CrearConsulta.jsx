import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TextField, Button, Box, Typography, Grid, Paper, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { CreateConsulta } from '../../services/Consulta/CreateConsulta';
import { GetPaciente } from '../../services/Paciente/GetPaciente';
import AddIcon from '@mui/icons-material/Add';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../state/state';
import { useNotification } from '../../context/NotificationContext';

const CrearConsulta = () => {
  const [consultorioId] = useAtom(consultorioIdAtom);
  const { pacienteId } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const fechaHoy = new Date().toLocaleDateString('en-CA');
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
  console.log(fechaHoy);
  useEffect(() => {
    const fetchPaciente = async () => {
      try {
        const resultado = await GetPaciente(pacienteId, consultorioId);
        if (resultado) {
          setPaciente(resultado);
        } else {
          showNotification('Error al obtener datos del paciente', 'error');
        }
      } catch (error) {
        showNotification('Error al cargar el paciente: ' + (error.response?.data || error.message), 'error');
      }
    };

    fetchPaciente();
  }, [pacienteId, consultorioId, showNotification]);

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
      showNotification('Consulta creada con éxito', 'success');
      navigate(`/consulta/${consultaId}`);
    } catch (error) {
      showNotification('Error al crear la consulta: ' + (error.response?.data || error.message), 'error');
    }
  };

  return (
    <Box 
      component="form" 
      onSubmit={handleSubmit} 
      sx={{ 
        width: '100%',
        minHeight: '100vh',
        p: 2,
        backgroundColor: '#f5f5f5'
      }}
    >
      <Paper elevation={0} sx={{ maxWidth: 1400, margin: 'auto', p: 2, backgroundColor: 'transparent' }}>
        <Typography 
          variant="h4" 
          component="h1" 
          gutterBottom 
          align="center"
          sx={{ 
            mb: 3,
            fontWeight: 'bold',
            color: '#2c3e50'
          }}
        >
          Crear Nueva Consulta
        </Typography>
        
        {paciente && (
          <Paper 
            elevation={3} 
            sx={{ 
              p: 2, 
              mb: 3, 
              backgroundColor: '#fff',
              borderRadius: 2,
              border: '1px solid #e0e0e0'
            }}
          >
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ 
                color: '#34495e',
                borderBottom: '2px solid #3498db',
                pb: 1,
                mb: 2
              }}
            >
              Información del Paciente
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="body1">
                  <strong>Nombre:</strong> {paciente.nombres} {paciente.apellidos}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body1">
                  <strong>{paciente.tipoDocumento}:</strong> {paciente.documento}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        )}

        <Paper 
          elevation={3} 
          sx={{ 
            p: 2, 
            mb: 3, 
            backgroundColor: '#fff',
            borderRadius: 2
          }}
        >
          <Typography 
            variant="h6" 
            sx={{ 
              mb: 2,
              color: '#34495e',
              borderBottom: '2px solid #3498db',
              pb: 1
            }}
          >
            Datos de la Consulta
          </Typography>
          
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Fecha"
                name="fecha"
                type="date"
                value={consulta.fecha}
                onChange={handleInputChange}
                InputLabelProps={{
                  shrink: true,
                }}
                required
                sx={{ 
                  backgroundColor: '#fff',
                  '& .MuiInputBase-input': {
                    fontSize: '1.1rem',
                    padding: '12px'
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Fecha Próxima Consulta"
                name="fechaProximaConsulta"
                type="date"
                value={consulta.fechaProximaConsulta || ''}
                onChange={handleInputChange}
                InputLabelProps={{
                  shrink: true,
                }}
                sx={{ 
                  backgroundColor: '#fff',
                  '& .MuiInputBase-input': {
                    fontSize: '1.1rem',
                    padding: '12px'
                  }
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Motivo"
                name="motivo"
                value={consulta.motivo}
                onChange={handleInputChange}
                multiline
                rows={4}
                required
                sx={{ 
                  backgroundColor: '#fff',
                  '& .MuiInputBase-input': {
                    fontSize: '1.1rem'
                  }
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Antecedentes"
                name="antecedentes"
                value={consulta.antecedentes}
                onChange={handleInputChange}
                multiline
                rows={4}
                sx={{ 
                  backgroundColor: '#fff',
                  '& .MuiInputBase-input': {
                    fontSize: '1.1rem'
                  }
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Síntomas"
                name="sintomas"
                value={consulta.sintomas}
                onChange={handleInputChange}
                multiline
                rows={4}
                sx={{ 
                  backgroundColor: '#fff',
                  '& .MuiInputBase-input': {
                    fontSize: '1.1rem'
                  }
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Examen Físico"
                name="examenFisico"
                value={consulta.examenFisico}
                onChange={handleInputChange}
                multiline
                rows={4}
                sx={{ 
                  backgroundColor: '#fff',
                  '& .MuiInputBase-input': {
                    fontSize: '1.1rem'
                  }
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Diagnóstico"
                name="diagnostico"
                value={consulta.diagnostico}
                onChange={handleInputChange}
                multiline
                rows={4}
                required
                sx={{ 
                  backgroundColor: '#fff',
                  '& .MuiInputBase-input': {
                    fontSize: '1.1rem'
                  }
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Tratamiento"
                name="tratamiento"
                value={consulta.tratamiento}
                onChange={handleInputChange}
                multiline
                rows={4}
                required
                sx={{ 
                  backgroundColor: '#fff',
                  '& .MuiInputBase-input': {
                    fontSize: '1.1rem'
                  }
                }}
              />
            </Grid>
          </Grid>
        </Paper>

        <Paper 
          elevation={3} 
          sx={{ 
            p: 2, 
            mb: 3, 
            backgroundColor: '#fff',
            borderRadius: 2
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography 
              variant="h6" 
              component="h2" 
              sx={{ 
                color: '#34495e',
                borderBottom: '2px solid #3498db',
                pb: 1
              }}
            >
              Medicamentos Recetados
            </Typography>
            <Button 
              onClick={addMedicamento} 
              variant="contained" 
              startIcon={<AddIcon />}
              sx={{
                backgroundColor: '#2ecc71',
                '&:hover': {
                  backgroundColor: '#27ae60',
                }
              }}
            >
              Agregar Medicamento
            </Button>
          </Box>

          {consulta.medicamentosRecetados.map((medicamento, index) => (
            <Paper 
              key={index} 
              elevation={2} 
              sx={{ 
                mb: 3, 
                p: 3,
                border: '1px solid #e0e0e0',
                position: 'relative'
              }}
            >
              <IconButton 
                onClick={() => removeMedicamento(index)} 
                sx={{ 
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  color: '#e74c3c',
                  zIndex: 10,
                  backgroundColor: 'white',
                  '&:hover': {
                    backgroundColor: '#ffebee',
                    color: '#c0392b'
                  }
                }}
                aria-label="Eliminar medicamento"
              >
                <DeleteIcon />
              </IconButton>
              
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Nombre del Medicamento"
                    name="nombre"
                    value={medicamento.nombre}
                    onChange={(e) => handleMedicamentoChange(index, e)}
                    required
                    sx={{ backgroundColor: '#fff' }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Dosis"
                    name="dosis"
                    value={medicamento.dosis}
                    onChange={(e) => handleMedicamentoChange(index, e)}
                    sx={{ backgroundColor: '#fff' }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Frecuencia"
                    name="frecuencia"
                    value={medicamento.frecuencia}
                    onChange={(e) => handleMedicamentoChange(index, e)}
                    sx={{ backgroundColor: '#fff' }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Duración"
                    name="duracion"
                    value={medicamento.duracion}
                    onChange={(e) => handleMedicamentoChange(index, e)}
                    sx={{ backgroundColor: '#fff' }}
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
                    sx={{ backgroundColor: '#fff' }}
                  />
                </Grid>
              </Grid>
            </Paper>
          ))}
        </Paper>

        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Button 
            type="submit" 
            variant="contained" 
            size="large"
            sx={{
              px: 6,
              py: 1.5,
              backgroundColor: '#3498db',
              '&:hover': {
                backgroundColor: '#2980b9',
              }
            }}
          >
            Crear Consulta
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default CrearConsulta;
