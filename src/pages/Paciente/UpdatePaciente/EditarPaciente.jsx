import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { UpdatePaciente } from '../../../services/Paciente/UpdatePaciente'
import { GetPaciente } from '../../../services/Paciente/GetPaciente';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../../state/state';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  MenuItem,
  FormControl,
  InputLabel,
  Select
} from '@mui/material';
import { TIPOS_DOCUMENTO } from '../../../constants'

const EditarPaciente = ({ open, onClose, onUpdate }) => {
  const [consultorioId] = useAtom(consultorioIdAtom);
  const { id } = useParams();
  const [paciente, setPaciente] = useState({
    nombres: '',
    apellidos: '',
    documento: '',
    tipoDocumento: '',
    telefono: '',
    correo: '',
    sexo: '',
    fechaNacimiento: ''
  });

  useEffect(() => {
    const fetchPaciente = async () => {
      const resultado = await GetPaciente(id, consultorioId);
      if (resultado) {
        setPaciente(resultado);
      }
    };

    if (open) {
      fetchPaciente();
    }
  }, [id, open]);

  const handleChange = (e) => {
    setPaciente({ ...paciente, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const resultado = await UpdatePaciente(paciente, consultorioId);
    if (resultado) {
      onUpdate(resultado);
      onClose();
    } else {
      alert('Error al actualizar el paciente');
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Editar Paciente</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2} sx={{ paddingTop: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Nombres"
                name="nombres"
                value={paciente.nombres}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Apellidos"
                name="apellidos"
                value={paciente.apellidos}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id="tipo-documento-label">Tipo de Documento</InputLabel>
                <Select
                  labelId="tipo-documento-label"
                  id="tipoDocumento"
                  name="tipoDocumento"
                  value={paciente.tipoDocumento}
                  onChange={handleChange}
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
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Documento"
                name="documento"
                value={paciente.documento}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Teléfono"
                name="telefono"
                value={paciente.telefono}
                onChange={handleChange}
                type="number"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Correo"
                name="correo"
                value={paciente.correo}
                onChange={handleChange}
                type="email"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Sexo"
                name="sexo"
                value={paciente.sexo}
                onChange={handleChange}
                required
              >
                <MenuItem value="Masculino">Masculino</MenuItem>
                <MenuItem value="Femenino">Femenino</MenuItem>
                <MenuItem value="Otro">Otro</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Fecha de Nacimiento"
                name="fechaNacimiento"
                value={paciente.fechaNacimiento}
                onChange={handleChange}
                type="date"
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>
          </Grid>
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditarPaciente;

