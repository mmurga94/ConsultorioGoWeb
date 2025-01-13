import { 
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box 
} from '@mui/material';
import { WhatsApp } from '@mui/icons-material';
import { useNotification } from '../context/NotificationContext';

export default function ConfirmacionWhatsAppModal({ open, onClose, paciente, fecha, hora, telefono }) {
    const { showNotification } = useNotification();

    const handleEnviarWhatsApp = () => {
        const mensaje = encodeURIComponent(
            `¡Hola ${paciente}! Tu cita ha sido confirmada para el día ${fecha} a las ${hora}. ¡Te esperamos!`
        );

        if (telefono === null || telefono === undefined) {
            showNotification('No hay un número de teléfono registrado para este paciente.', 'error');
            return;
        }

        window.open(`https://wa.me/+51${telefono}?text=${mensaje}`, '_blank');
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Enviar Confirmación por WhatsApp</DialogTitle>
            <DialogContent>
                <Typography>
                    ¿Deseas enviar un mensaje de confirmación por WhatsApp al paciente?
                </Typography>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>
                    Cancelar
                </Button>
                <Button 
                    variant="contained" 
                    color="success" 
                    startIcon={<WhatsApp />}
                    onClick={handleEnviarWhatsApp}
                >
                    Enviar WhatsApp
                </Button>
            </DialogActions>
        </Dialog>
    );
} 