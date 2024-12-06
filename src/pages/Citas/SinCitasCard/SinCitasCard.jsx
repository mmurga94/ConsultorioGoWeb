import { Box, Typography } from '@mui/material';

export default function SinCitasCard(){
    return (
        <Box 
            sx={{ 
                textAlign: 'center',
                py: 4,
                color: 'text.secondary'
            }}
        >
            <Typography variant="h6">
                No hay citas programadas
            </Typography>
            <Typography variant="body2">
                para este día
            </Typography>
        </Box>
    )
}