import React, { useState } from 'react';
import { TextField, Button, Box, Typography, FormControl, InputLabel, Select, MenuItem, Grid } from '@mui/material';
import { TIPOS_DOCUMENTO } from '../../constants';
import { CreatePaciente } from '../../services/Paciente/CreatePaciente,';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../state/state';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../../context/NotificationContext';

const CrearPaciente = () => {
  const [paciente, setPaciente] = useState({
    tipoDocumento: '',
    documento: '',
    nombres: '',
    apellidos: '',
    sexo: '',
    telefono: null,
    correo: '',
    fechaNacimiento: '',
  });
  const [consultorioId] = useAtom(consultorioIdAtom);
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    if (name === 'telefono') {
      // Si el campo está vacío, establecer como null, de lo contrario convertir a número
      setPaciente({ ...paciente, [name]: value === '' ? null : parseInt(value, 10) });
    } else {
      setPaciente({ ...paciente, [name]: value });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const pacienteToSend = {
        ...paciente,
        telefono: paciente.telefono === '' ? null : paciente.telefono,
      };
      const pacienteId = await CreatePaciente(pacienteToSend, consultorioId);
      showNotification('Paciente creado con éxito', 'success');
      setPaciente({
        tipoDocumento: '',
        documento: '',
        nombres: '',
        apellidos: '',
        sexo: '',
        telefono: null,
        correo: '',
        fechaNacimiento: '',
      });
      navigate(`/paciente/${pacienteId}`);
    } catch (error) {
      showNotification(
        'Error al crear el paciente: ' + (error.response?.data || error.message),
        'error'
      );
    }
  };

  return (
    <Box 
        component="form" 
        onSubmit={handleSubmit} 
        sx={{ 
            maxWidth: { xs: '100%', sm: '600px' }, 
            margin: 'auto', 
            mt: { xs: 2, sm: 4 },
            px: { xs: 2, sm: 0 }
        }}
    >
        <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
                <Typography variant="h4" component="h1" gutterBottom>
                    Crear Paciente
                </Typography>
                <FormControl fullWidth margin="normal">
                    <InputLabel id="tipo-documento-label">Tipo de Documento</InputLabel>
                    <Select
                        labelId="tipo-documento-label"
                        id="tipoDocumento"
                        name="tipoDocumento"
                        value={paciente.tipoDocumento}
                        onChange={handleInputChange}
                        label="Tipo de Documento"
                        required
                    >
                        {TIPOS_DOCUMENTO.map((tipo) => (
                            <MenuItem key={tipo.value} value={tipo.value}>
                                {tipo.label}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <TextField
                    fullWidth
                    margin="normal"
                    label="Documento"
                    name="documento"
                    value={paciente.documento}
                    onChange={handleInputChange}
                    required
                />
                <TextField
                    fullWidth
                    margin="normal"
                    label="Nombres"
                    name="nombres"
                    value={paciente.nombres}
                    onChange={handleInputChange}
                    required
                />
                <TextField
                    fullWidth
                    margin="normal"
                    label="Apellidos"
                    name="apellidos"
                    value={paciente.apellidos}
                    onChange={handleInputChange}
                    required
                />
                <FormControl fullWidth margin="normal">
                    <InputLabel id="sexo-label">Sexo</InputLabel>
                    <Select
                        labelId="sexo-label"
                        id="sexo"
                        name="sexo"
                        label="Sexo"
                        value={paciente.sexo}
                        onChange={handleInputChange}
                        required
                    >
                        <MenuItem value="M">Masculino</MenuItem>
                        <MenuItem value="F">Femenino</MenuItem>
                    </Select>
                </FormControl>
                <TextField
                    fullWidth
                    margin="normal"
                    label="Teléfono"
                    name="telefono"
                    type="number"
                    value={paciente.telefono === null ? '' : paciente.telefono}  // Modificado
                    onChange={handleInputChange}
                />
                <TextField
                    fullWidth
                    margin="normal"
                    label="Correo"
                    name="correo"
                    type="email"
                    value={paciente.correo}
                    onChange={handleInputChange}
                />
                <TextField
                    fullWidth
                    margin="normal"
                    label="Fecha de Nacimiento"
                    name="fechaNacimiento"
                    type="date"
                    value={paciente.fechaNacimiento}
                    onChange={handleInputChange}
                    InputLabelProps={{
                        shrink: true,
                    }}
                    required
                />
                <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
                    Crear Paciente
                </Button>
            </Grid>
        </Grid>
    </Box>
  );
};

export default CrearPaciente;
