import { Box, CircularProgress } from '@mui/material';

export default function CitaLoadingCard(){
    return (
        <Box 
            sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bgcolor: 'rgba(255, 255, 255, 0.8)',
                zIndex: 1
            }}
        >
            <CircularProgress />
        </Box>
    )
}