import { useState, useEffect } from 'react';
import { 
  Box, Typography, Button, IconButton, TextField, CircularProgress, Divider,
  Switch, FormControlLabel 
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../../state/state';
import { useTheme, useMediaQuery } from '@mui/material';
import { getConfiguracionCita, setConfiguracionCita } from '../../../services/ConfiguracionCita/ConfiguracionCita';
import { useNotification } from '../../../context/NotificationContext';

const diasSemana = [
  { value: 1, label: 'Lunes' },
  { value: 2, label: 'Martes' },
  { value: 3, label: 'Miércoles' },
  { value: 4, label: 'Jueves' },
  { value: 5, label: 'Viernes' },
  { value: 6, label: 'Sábado' },
  { value: 0, label: 'Domingo' },
];

const HorarioRangoItem = ({ rango, index, dia, onDelete, actualizarHorario }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (isMobile) {
    return (
      <Box sx={{ position: 'relative', mb: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, width: '80%' }}>
          <TextField
            size="small"
            type="time"
            label="Hora inicio"
            value={rango.horaInicio}
            onChange={(e) => actualizarHorario(dia, index, 'horaInicio', e.target.value)}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            size="small"
            type="time"
            label="Hora fin"
            value={rango.horaFin}
            onChange={(e) => actualizarHorario(dia, index, 'horaFin', e.target.value)}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
        </Box>
        <IconButton 
          size="small"
          color="error" 
          onClick={() => onDelete(dia, index)}
          sx={{
            position: 'absolute',
            right: 0,
            top: 0
          }}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
      <TextField
        size="small"
        type="time"
        value={rango.horaInicio}
        onChange={(e) => actualizarHorario(dia, index, 'horaInicio', e.target.value)}
        sx={{ width: '140px' }}
      />
      <Typography sx={{ color: 'text.secondary' }}>a</Typography>
      <TextField
        size="small"
        type="time"
        value={rango.horaFin}
        onChange={(e) => actualizarHorario(dia, index, 'horaFin', e.target.value)}
        sx={{ width: '140px' }}
      />
      <IconButton 
        size="small"
        color="error" 
        onClick={() => onDelete(dia, index)}
      >
        <DeleteIcon fontSize="small" />
      </IconButton>
    </Box>
  );
};

const ConfiguracionCitas = () => {
  const [horarios, setHorarios] = useState({});
  const [consultorioId] = useAtom(consultorioIdAtom);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [citasPublicUrl, setUrlValue] = useState('');
  const [urlError, setUrlError] = useState('');
  const [duracionCita, setDuracionCita] = useState('');
  const [activarAgendamiento, setActivarAgendamiento] = useState(false);
  const [switchError, setSwitchError] = useState('');
  const { showNotification } = useNotification();

  const convertTimeSpanToMinutes = (timeSpan) => {
    if (!timeSpan) return '';
    const [hours, minutes] = timeSpan.split(':');
    return parseInt(hours) * 60 + parseInt(minutes);
  };

  const formatTimeSpan = (minutes) => {
    if (!minutes) return null;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${remainingMinutes.toString().padStart(2, '0')}:00`;
  };

  const cargarDatos = async () => {
    if (!consultorioId) return;
    
    try {
      setLoading(true);
      const data = await getConfiguracionCita(consultorioId);
      console.log(data);
      if (data) {
        if (data.horariosDisponibles) {
          setHorarios(agruparHorariosPorDia(data.horariosDisponibles));
        }
        setUrlValue(data.citasPublicUrl || '');
        setDuracionCita(convertTimeSpanToMinutes(data.duracionCita) || '');
        setActivarAgendamiento(data.activarAgendamientoCita);
      }
    } catch (error) {
      console.error('Error al cargar datos:', error);
      showNotification('Error al cargar la configuración de citas', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, [consultorioId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Nuevo useEffect para manejar el estado del switch
  useEffect(() => {
    if (!citasPublicUrl || !duracionCita) {
      setActivarAgendamiento(false);
      setSwitchError('Para activar el agendamiento de citas, primero debes configurar la URL y la duración de las citas');
    }else{
      setSwitchError('');
    }
  }, [citasPublicUrl, duracionCita]);

  const agruparHorariosPorDia = (horariosList) => {
    if (!Array.isArray(horariosList)) return {};
    
    const agrupados = {};
    horariosList.forEach(horario => {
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

  const handleDuracionCitaChange = (event) => {
    setDuracionCita(event.target.value);
  };

  const handleActivarAgendamientoChange = (event) => {
    if (!citasPublicUrl || !duracionCita) {
      return;
    }
    setActivarAgendamiento(event.target.checked);
  };

  const guardarConfiguracion = async () => {
    try {
      setSaving(true);
      const horariosFormateados = Object.entries(horarios).flatMap(([dia, rangos]) =>
        rangos.map(rango => ({
          diaDeLaSemana: parseInt(dia),
          horaInicio: rango.horaInicio,
          horaFin: rango.horaFin
        }))
      );

      const configuracion = {
        duracionCita: formatTimeSpan(duracionCita),
        citasPublicUrl,
        horariosDisponibles: horariosFormateados,
        activarAgendamientoCita: activarAgendamiento
      };

      await setConfiguracionCita(configuracion, consultorioId);
      showNotification('Configuración guardada con éxito', 'success');
      await cargarDatos();
    } catch (error) {
      if (error.response?.data?.includes('Ya existe otro consultorio con esa url')) {
        setUrlError('Ya existe otro consultorio con esa URL');
      } else {
        showNotification('Error al guardar la configuración', 'error');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '400px'
      }}>
        <CircularProgress />
      </Box>
    );
  }
  console.log(switchError)
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      {/* Sección Duración de Cita y URL */}
      <Box sx={{ p: { xs: 1, sm: 2 } }}>
        <Typography 
          variant="h6" 
          gutterBottom 
          sx={{ 
            fontSize: { xs: '1rem', sm: '1.1rem' },
            fontWeight: 500,
            color: 'text.primary',
            mb: { xs: 1, sm: 1.5 }
          }}
        >
          Configuración General
        </Typography>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column',
          gap: 2
        }}>
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: 2,
            flexWrap: 'wrap'
          }}>
            <FormControlLabel
              control={
                <Switch
                  checked={activarAgendamiento}
                  onChange={handleActivarAgendamientoChange}
                  color="primary"
                  disabled={!citasPublicUrl || !duracionCita}
                />
              }
              label={activarAgendamiento ? "Agendamiento de citas activado" : "Agendamiento de citas desactivado"}
            />
            {switchError && (
              <Typography 
                color="error" 
                variant="body2" 
                sx={{ 
                  backgroundColor: 'error.lighter',
                  p: 1,
                  borderRadius: 1,
                  fontSize: '0.875rem',
                  flex: 1
                }}
              >
                {switchError}
              </Typography>
            )}
          </Box>
          <Box sx={{ 
            display: 'flex', 
            gap: 2,
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'flex-start' }
          }}>
            <TextField
              size="small"
              label="URL para citas"
              value={citasPublicUrl}
              onChange={handleUrlChange}
              error={!!urlError}
              helperText={urlError || 'URL para que los pacientes agenden citas'}
              sx={{ 
                width: { xs: '100%', sm: '60%' }
              }}
            />
            <TextField
              size="small"
              label="Duración (minutos)"
              type="number"
              value={duracionCita}
              onChange={handleDuracionCitaChange}
              helperText="Duración de citas"
              sx={{ 
                width: { xs: '100%', sm: '40%' }
              }}
            />
          </Box>
        </Box>
      </Box>

      <Divider />

      {/* Sección Horarios */}
      <Box sx={{ p: { xs: 1, sm: 2 } }}>
        <Typography 
          variant="h6" 
          sx={{ 
            fontSize: { xs: '1rem', sm: '1.1rem' },
            fontWeight: 500,
            color: 'text.primary',
            mb: { xs: 1.5, sm: 2 }
          }}
        >
          Horarios de Atención
        </Typography>
        
        <Box sx={{ 
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: 1.5, sm: 2 }
        }}>
          {diasSemana.map(({ value: dia, label }) => (
            <Box key={dia}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center',
                justifyContent: 'space-between',
                mb: { xs: 0.5, sm: 1 }
              }}>
                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                    fontWeight: 500,
                    color: 'text.secondary'
                  }}
                >
                  {label}
                </Typography>
                <Button
                  startIcon={<AddIcon />}
                  onClick={() => agregarHorario(dia)}
                  size="small"
                  sx={{ 
                    minWidth: 'auto',
                    fontSize: { xs: '0.8rem', sm: '0.875rem' }
                  }}
                >
                  Agregar
                </Button>
              </Box>
              
              <Box sx={{ 
                pl: { xs: 0.5, sm: 1 },
                '& > div': {
                  display: 'flex',
                  gap: 2,
                  mb: 1,
                  alignItems: 'center'
                }
              }}>
                {horarios[dia]?.map((rango, index) => (
                  <HorarioRangoItem
                    key={index}
                    rango={rango}
                    index={index}
                    dia={dia}
                    onDelete={eliminarHorario}
                    actualizarHorario={actualizarHorario}
                  />
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Botón Guardar */}
      <Box sx={{ p: { xs: 1, sm: 2 } }}>
        <Button 
          variant="contained" 
          color="primary" 
          onClick={guardarConfiguracion}
          fullWidth
          disabled={saving}
          sx={{ mt: 2 }}
        >
          {saving ? (
            <>
              <CircularProgress size={24} color="inherit" sx={{ mr: 1 }} />
              Guardando...
            </>
          ) : (
            'Guardar Configuración'
          )}
        </Button>
      </Box>
    </Box>
  );
};

export default ConfiguracionCitas; 