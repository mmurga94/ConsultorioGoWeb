import { useState } from 'react';
import { Box, Typography, Paper, Tabs, Tab, useTheme, useMediaQuery } from '@mui/material';
import ConfiguracionCitas from './components/ConfiguracionCitas';
import InformacionConsultorio from './components/InformacionConsultorio';

const Configuracion = () => {
  const [tabActual, setTabActual] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleTabChange = (event, newValue) => {
    setTabActual(newValue);
  };

  return (
    <Box sx={{ 
      p: { xs: 2, sm: 3 },
      width: '100%',
      maxWidth: '1200px',
      mx: 'auto'
    }}>
      <Typography 
        variant="h4" 
        gutterBottom
        sx={{
          fontSize: { xs: '1.5rem', sm: '2rem' },
          mb: { xs: 2, sm: 3 }
        }}
      >
        Configuración
      </Typography>
      
      <Paper sx={{ 
        p: { xs: 2, sm: 3 },
        mb: 3,
        borderRadius: 2
      }}>
        <Tabs 
          value={tabActual} 
          onChange={handleTabChange} 
          sx={{ 
            mb: { xs: 2, sm: 3 },
            '& .MuiTab-root': {
              fontSize: { xs: '0.875rem', sm: '1rem' },
              minWidth: { xs: 'auto', sm: 160 },
              px: { xs: 1, sm: 2 }
            }
          }}
          orientation={isMobile ? 'vertical' : 'horizontal'}
          variant={isMobile ? 'scrollable' : 'standard'}
        >
          <Tab label="Configuración de Citas" />
          <Tab label="Información de Consultorio" />
        </Tabs>

        <Box sx={{ mt: { xs: 2, sm: 3 } }}>
          {tabActual === 0 && <ConfiguracionCitas />}
          {tabActual === 1 && <InformacionConsultorio />}
        </Box>
      </Paper>
    </Box>
  );
};

export default Configuracion; 