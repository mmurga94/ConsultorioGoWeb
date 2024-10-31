import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button
} from '@mui/material';
import { CreateAlergia } from '../../../services/Alergia/CreateAlergia'
import { useAtom } from 'jotai';
import { consultorioIdAtom } from '../../../state/state';

const AgregarAlergiaModal = ({ open, onClose, pacienteId, onAlergiaAdded }) => {
    const [consultorioId] = useAtom(consultorioIdAtom);
    const [descripcion, setDescripcion] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const nuevaAlergia = {
                descripcion,
                pacienteId
            };
            await CreateAlergia(nuevaAlergia,consultorioId);
            onAlergiaAdded();
            onClose();
        } catch (error) {
            console.error("Error al agregar alergia:", error);
            // Aquí podrías mostrar un mensaje de error al usuario
        }
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Agregar Nueva Alergia</DialogTitle>
            <form onSubmit={handleSubmit}>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Descripción de la Alergia"
                        type="text"
                        fullWidth
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        required
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancelar</Button>
                    <Button type="submit" variant="contained" color="primary">
                        Agregar
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default AgregarAlergiaModal;
