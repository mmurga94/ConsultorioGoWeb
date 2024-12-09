import { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, IconButton, TextField, CircularProgress, Divider 
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../../state/state';
import { useTheme, useMediaQuery } from '@mui/material';
import { getHorariosDisponibles, upsertHorariosDisponibles } from '../../../services/Horarios/Horarios';
import { getCitasPublicUrl, setCitasPublicUrl } from '../../../services/Consultorio/CitasPublicUrl';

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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [citasPublicUrl, setUrlValue] = useState('');
  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setIsLoading(true);
        await cargarHorarios();
        const url = await getCitasPublicUrl(consultorioId);
        setUrlValue(url || '');
      } catch (error) {
        console.error('Error al cargar datos:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    cargarDatos();
  }, [consultorioId]);

  const cargarHorarios = async () => {
    try {
      setIsLoading(true);
      const data = await getHorariosDisponibles(consultorioId);
      setHorarios(agruparHorariosPorDia(data));
    } catch (error) {
      console.error('Error al cargar horarios:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const agruparHorariosPorDia = (horariosList) => {
    const agrupados = {};
    horariosList?.forEach(horario => {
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
      [dia]: [...(prev[dia] || []), { horaInicio: '09:00', horaFin: '18:00' }]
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

  const handleUrlChange = (event) => {
    const value = event.target.value;
    setUrlValue(value);
    setUrlError('');
  };

  const handleSaveUrl = async () => {
    try {
      await setCitasPublicUrl(citasPublicUrl, consultorioId);
      setUrlError('');
    } catch (error) {
      if (error.response?.data?.includes('Ya existe otro consultorio con esa url')) {
        setUrlError('Ya existe otro consultorio con esa URL');
      } else {
        console.error('Error al guardar URL:', error);
      }
    }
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

  const renderHorario = (dia, rango, index) => (
    <Box key={index} sx={{ mb: { xs: 1, sm: 2 }, display: 'flex', gap: 1 }}>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontSize: { xs: '0.875rem', sm: '1rem' } }}>
          Turno {index + 1}
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 1, sm: 2 } }}>
          <TextField
            label="Hora de inicio"
            type="time"
            value={rango.horaInicio}
            onChange={(e) => actualizarHorario(dia, index, 'horaInicio', e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
            size={isMobile ? 'small' : 'medium'}
          />
          <TextField
            label="Hora de fin"
            type="time"
            value={rango.horaFin}
            onChange={(e) => actualizarHorario(dia, index, 'horaFin', e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
            size={isMobile ? 'small' : 'medium'}
          />
        </Box>
      </Box>
      <IconButton 
        color="error" 
        onClick={() => eliminarHorario(dia, index)}
        sx={{ alignSelf: { xs: 'center', sm: 'stretch' }, mt: { xs: 3, sm: 3 } }}
      >
        <DeleteIcon />
      </IconButton>
    </Box>
  );

  const renderDia = ({ value: dia, label }) => (
    <Box key={dia} sx={{ mb: { xs: 2, sm: 3 } }}>
      <Box sx={{ 
        display: 'flex', 
        alignItems: { xs: 'flex-start', sm: 'center' },
        flexDirection: { xs: 'column', sm: 'row' },
        gap: { xs: 1, sm: 2 },
        mb: 2 
      }}>
        <Typography variant="h6" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' }, minWidth: '100px' }}>
          {label}
        </Typography>
        <Button
          startIcon={<AddIcon />}
          onClick={() => agregarHorario(dia)}
          size={isMobile ? 'small' : 'medium'}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          Agregar Horario
        </Button>
      </Box>
      {horarios[dia]?.map((rango, index) => renderHorario(dia, rango, index))}
    </Box>
  );

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
          URL Pública para Citas
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
          <TextField
            fullWidth
            label="URL para citas"
            value={citasPublicUrl}
            onChange={handleUrlChange}
            error={!!urlError}
            helperText={urlError || 'Esta URL será utilizada para que los pacientes agenden citas'}
          />
          <Button 
            variant="contained" 
            onClick={handleSaveUrl}
            sx={{ 
              minWidth: { sm: '200px' },
              height: { sm: '56px' }
            }}
          >
            Guardar URL
          </Button>
        </Box>
      </Box>

      <Divider sx={{ mb: 4 }} />

      <Typography variant="h5" gutterBottom sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' }, mb: { xs: 2, sm: 3 } }}>
        Horarios de Atención
      </Typography>
      
      <Box sx={{ overflowY: { xs: 'auto', sm: 'visible' }, px: { xs: 1, sm: 0 }, mb: { xs: 3, sm: 4 } }}>
        {diasSemana.map(renderDia)}
      </Box>

      <Box sx={{ mt: 'auto', pt: 2 }}>
        <Button variant="contained" color="primary" onClick={guardarHorarios} fullWidth>
          Guardar Horarios
        </Button>
      </Box>
    </Box>
  );
};

export default HorariosAtencion; 