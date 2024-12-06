import { useState } from 'react';
import { Box, Typography, Paper, Tabs, Tab } from '@mui/material';
import HorariosAtencion from './components/HorariosAtencion';
import InformacionConsultorio from './components/InformacionConsultorio';

const Configuracion = () => {
  const [tabActual, setTabActual] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabActual(newValue);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Configuración
      </Typography>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        <Tabs value={tabActual} onChange={handleTabChange} sx={{ mb: 3 }}>
          <Tab label="Horarios de Atención" />
          <Tab label="Información de Consultorio" />
        </Tabs>

        {tabActual === 0 && <HorariosAtencion />}
        {tabActual === 1 && <InformacionConsultorio />}
      </Paper>
    </Box>
  );
};

export default Configuracion; 