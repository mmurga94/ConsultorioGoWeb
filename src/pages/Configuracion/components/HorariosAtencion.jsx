import { useState, useEffect } from 'react';
import { Box, Typography, Grid, Button, IconButton, TextField, CircularProgress } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { getHorariosDisponibles, upsertHorariosDisponibles } from '../../../services/Horarios/Horarios';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../../state/state';

const diasSemana = [
  { value: 1, label: 'Lunes' },
  { value: 2, label: 'Martes' },
  { value: 3, label: 'Miércoles' },
  { value: 4, label: 'Jueves' },
  { value: 5, label: 'Viernes' },
  { value: 6, label: 'Sábado' },
  { value: 0, label: 'Domingo' },
];

const HorariosAtencion = () => {
  const [horarios, setHorarios] = useState({});
  const [consultorioId] = useAtom(consultorioIdAtom);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    cargarHorarios();
  }, []);

  const cargarHorarios = async () => {
    try {
      setIsLoading(true);
      const data = await getHorariosDisponibles(consultorioId);
      const horariosAgrupados = agruparHorariosPorDia(data);
      setHorarios(horariosAgrupados);
    } catch (error) {
      console.error('Error al cargar horarios:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const agruparHorariosPorDia = (horariosList) => {
    const agrupados = {};
    horariosList.length > 0 && horariosList.forEach(horario => {
      if (!agrupados[horario.diaDeLaSemana]) {
        agrupados[horario.diaDeLaSemana] = [];
      }
      agrupados[horario.diaDeLaSemana].push({
        horaInicio: horario.horaInicio.slice(0, 5),
        horaFin: horario.horaFin.slice(0, 5)
      });
    });
    return agrupados;
  };

  const agregarHorario = (dia) => {
    setHorarios(prev => ({
      ...prev,
      [dia]: [...(prev[dia] || []), {
        horaInicio: '09:00',
        horaFin: '18:00'
      }]
    }));
  };

  const eliminarHorario = (dia, index) => {
    setHorarios(prev => ({
      ...prev,
      [dia]: prev[dia].filter((_, i) => i !== index)
    }));
  };

  const actualizarHorario = (dia, index, campo, valor) => {
    setHorarios(prev => ({
      ...prev,
      [dia]: prev[dia].map((horario, i) => 
        i === index ? { ...horario, [campo]: valor } : horario
      )
    }));
  };

  const guardarHorarios = async () => {
    try {
      const horariosFormateados = Object.entries(horarios).flatMap(([dia, rangos]) =>
        rangos.map(rango => ({
          diaDeLaSemana: parseInt(dia),
          horaInicio: rango.horaInicio,
          horaFin: rango.horaFin
        }))
      );

      await upsertHorariosDisponibles(horariosFormateados, consultorioId);
      await cargarHorarios();
    } catch (error) {
      console.error('Error al guardar horarios:', error);
    }
  };

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Horarios de Atención
      </Typography>
      
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      ) : (
        diasSemana.map(({ value: dia, label }) => (
          <Box key={dia} sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">{label}</Typography>
              <Button
                startIcon={<AddIcon />}
                onClick={() => agregarHorario(dia)}
                sx={{ ml: 2 }}
              >
                Agregar Horario
              </Button>
            </Box>

            {horarios[dia]?.map((rango, index) => (
              <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={5}>
                  <TextField
                    label="Hora de inicio"
                    type="time"
                    value={rango.horaInicio}
                    onChange={(e) => actualizarHorario(dia, index, 'horaInicio', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12} sm={5}>
                  <TextField
                    label="Hora de fin"
                    type="time"
                    value={rango.horaFin}
                    onChange={(e) => actualizarHorario(dia, index, 'horaFin', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12} sm={2}>
                  <IconButton 
                    color="error" 
                    onClick={() => eliminarHorario(dia, index)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Grid>
              </Grid>
            ))}
          </Box>
        ))
      )}

      <Button
        variant="contained"
        color="primary"
        onClick={guardarHorarios}
        sx={{ mt: 2 }}
      >
        Guardar Horarios
      </Button>
    </>
  );
};

export default HorariosAtencion; 