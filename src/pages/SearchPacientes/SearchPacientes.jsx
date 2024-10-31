import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GetPacientes } from '../../services/Paciente/GetPacientes';
import { 
  Box, 
  TextField, 
  Button, 
  Grid, 
  List, 
  ListItemText, 
  ListItemButton,
  Typography 
} from '@mui/material';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { TIPOS_DOCUMENTO } from '../../constants';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../state/state';

const SearchPacientes = () => {
    const [tipoDocumento, setTipoDocumento] = useState(TIPOS_DOCUMENTO[0].value);
    const [consultorioId] = useAtom(consultorioIdAtom);
    const [numeroDocumento, setNumeroDocumento] = useState('');
    const [pacientes, setPacientes] = useState([]);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const buscarPacientes = async () => {
        if (!numeroDocumento.trim()) {
            setError('Por favor, ingrese un número de documento');
            return;
        }

        setError('');
        const resultado = await GetPacientes(tipoDocumento, numeroDocumento, consultorioId);

        if (resultado && resultado.length > 0) {
            setPacientes(resultado);
            setMensaje('');
        } else {
            setMensaje('No se encontraron pacientes con los datos ingresados, por favor verifique los datos e intente nuevamente.');
            setPacientes([]);
        }
    };

    const verDetalles = (id) => {
        navigate(`/paciente/${id}`);
    };

    return (
        <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
            <Grid container spacing={{ xs: 1, sm: 2 }} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                        <InputLabel id="tipo-documento-label">Tipo de Documento</InputLabel>
                        <Select
                            labelId="tipo-documento-label"
                            id="tipoDocumento"
                            value={tipoDocumento}
                            onChange={(e) => setTipoDocumento(e.target.value)}
                            label="Tipo de Documento"
                        >
                            {TIPOS_DOCUMENTO.map((tipo) => (
                                <MenuItem key={tipo.value} value={tipo.value}>
                                    {tipo.label}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <TextField
                        fullWidth
                        label="Número de Documento"
                        value={numeroDocumento}
                        onChange={(e) => setNumeroDocumento(e.target.value)}
                        error={!!error}
                        helperText={error}
                    />
                </Grid>
                <Grid item xs={12} sm={4}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={buscarPacientes}
                        fullWidth
                        sx={{ height: '100%' }}
                        disabled={!numeroDocumento.trim()}
                    >
                        Buscar Pacientes
                    </Button>
                </Grid>
            </Grid>

            {mensaje && (
                <Typography variant="body1" color="error" sx={{ mt: 2, textAlign: 'center' }}>
                    {mensaje}
                </Typography>
            )}

            {pacientes.length > 0 && (
                <List>
                    {pacientes.map((paciente) => (
                        <ListItemButton key={paciente.id} divider onClick={() => verDetalles(paciente.id)}>
                            <ListItemText
                                primary={`${paciente.nombres} ${paciente.apellidos}`}
                                secondary={
                                    <>
                                        <Typography component="span" variant="body2" color="text.primary">
                                            {paciente.tipoDocumento}: {paciente.documento}
                                        </Typography>
                                        <br />
                                        <Typography component="span" variant="body2">
                                            Sexo: {paciente.sexo}
                                        </Typography>
                                    </>
                                }
                            />
                        </ListItemButton>
                    ))}
                </List>
            )}
        </Box>
    );
};

export default SearchPacientes;
