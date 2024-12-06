import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function AgendarCita(citaData, tenantId) {
    try {
        const response = await ServerCalls.post(`${CONSULTORIO_API_URL}/cita`, citaData, {
            headers: {
                'Content-Type': 'application/json',
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al agendar cita:", error.response?.data);
        throw error;
    }
} 