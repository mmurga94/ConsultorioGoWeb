import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function ConfirmarCita(citaId, tenantId) {
    try {
        const response = await ServerCalls.put(`${CONSULTORIO_API_URL}/cita`, null, {
            params: {
                Id: citaId
            },
            headers: {
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al confirmar cita:", error.response?.data);
        throw error;
    }
} 