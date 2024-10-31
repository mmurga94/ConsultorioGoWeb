import { useAtom } from "jotai";
import { consultorioAtom, consultorioIdAtom } from "../../state/state";
import { useState } from "react";
import { Typography, TextField, Button, Box } from "@mui/material";
import { CreateConsultorio } from "../../services/Consultorio/CreateConsultorio";

const CrearConsultorio = () => {
    const [consultorioName, setConsultorioName] = useState("");
    const [,setConsultorioId] = useAtom(consultorioIdAtom);
    const [, setConsultorio] = useAtom(consultorioAtom);
    
    const handleCreateConsultorio = async (e) => {
        e.preventDefault();
        try {
            console.log('Hola')
            const response = await CreateConsultorio({consultorioName: consultorioName});
            setConsultorio(response);
            setConsultorioId(response.id)
        } catch (error) {
            console.error("Error al crear consultorio:", error);
        }
    };

    return(
        <Box padding='5rem'>
            <Typography variant="h4" gutterBottom>
                Crear Consultorio
            </Typography>
            <form onSubmit={handleCreateConsultorio}>
                <TextField
                    fullWidth
                    label="Nombre del Consultorio"
                    variant="outlined"
                    value={consultorioName}
                    onChange={(e) => setConsultorioName(e.target.value)}
                    margin="normal"
                />
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ mt: 2 }}
                >
                    Crear Consultorio
                </Button>
            </form>
        </Box>
    )
}

export default CrearConsultorio;