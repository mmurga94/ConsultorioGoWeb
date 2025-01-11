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

const HorariosAtencion = () => {
  const [horarios, setHorarios] = useState({});
  const [consultorioId] = useAtom(consultorioIdAtom);
  const [loadingHorarios, setLoadingHorarios] = useState(true);
  const [loadingUrl, setLoadingUrl] = useState(true);
  const [savingUrl, setSavingUrl] = useState(false);
  const [citasPublicUrl, setUrlValue] = useState('');
  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    cargarDatos();
  }, [consultorioId]);

  const cargarDatos = async () => {
    await Promise.all([
      cargarHorarios(),
      cargarUrl()
    ]);
  };

  const cargarUrl = async () => {
    try {
      setLoadingUrl(true);
      const url = await getCitasPublicUrl(consultorioId);
      setUrlValue(url || '');
    } catch (error) {
      console.error('Error al cargar URL:', error);
    } finally {
      setLoadingUrl(false);
    }
  };

  const cargarHorarios = async () => {
    try {
      setLoadingHorarios(true);
      const data = await getHorariosDisponibles(consultorioId);
      setHorarios(agruparHorariosPorDia(data));
    } catch (error) {
      console.error('Error al cargar horarios:', error);
    } finally {
      setLoadingHorarios(false);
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
      setSavingUrl(true);
      await setCitasPublicUrl(citasPublicUrl, consultorioId);
      setUrlError('');
    } catch (error) {
      if (error.response?.data?.includes('Ya existe otro consultorio con esa url')) {
        setUrlError('Ya existe otro consultorio con esa URL');
      } else {
        console.error('Error al guardar URL:', error);
      }
    } finally {
      setSavingUrl(false);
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

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 } }}>
      {/* Sección URL */}
      <Box sx={{ 
        position: 'relative', 
        minHeight: { xs: '120px', sm: '100px' }
      }}>
        {(loadingUrl || savingUrl) ? (
          <Box sx={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            zIndex: 1
          }}>
            <CircularProgress />
          </Box>
        ) : null}
        <Box sx={{ 
          filter: (loadingUrl || savingUrl) ? 'blur(1px)' : 'none',
          p: { xs: 1, sm: 2 }
        }}>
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
            URL Pública para Citas
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            gap: { xs: 1, sm: 2 }, 
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'flex-start'
          }}>
            <TextField
              fullWidth
              size="small"
              label="URL para citas"
              value={citasPublicUrl}
              onChange={handleUrlChange}
              error={!!urlError}
              helperText={urlError || 'URL para que los pacientes agenden citas'}
              sx={{ 
                flex: 1,
                '& .MuiFormHelperText-root': {
                  fontSize: { xs: '0.7rem', sm: '0.75rem' }
                }
              }}
              disabled={loadingUrl || savingUrl}
            />
            <Button 
              variant="contained" 
              onClick={handleSaveUrl}
              size="small"
              disabled={loadingUrl || savingUrl}
              sx={{ 
                minWidth: { xs: '100%', sm: '120px' },
                height: { xs: '36px', sm: '40px' }
              }}
            >
              Guardar URL
            </Button>
          </Box>
        </Box>
      </Box>

      <Divider sx={{ my: { xs: 1, sm: 2 } }} />

      {/* Sección Horarios */}
      <Box sx={{ 
        position: 'relative', 
        minHeight: { xs: '300px', sm: '400px' }
      }}>
        {loadingHorarios ? (
          <Box sx={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            zIndex: 1
          }}>
            <CircularProgress />
          </Box>
        ) : null}
        <Box sx={{ 
          filter: loadingHorarios ? 'blur(1px)' : 'none',
          p: { xs: 1, sm: 2 }
        }}>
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

          <Box sx={{ mt: 2 }}>
            <Button 
              variant="contained" 
              color="primary" 
              onClick={guardarHorarios}
              fullWidth
              size="small"
            >
              Guardar Horarios
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default HorariosAtencion; 