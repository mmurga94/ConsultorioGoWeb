import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetSlotsDisponibles(fecha, tenantId) {
    try {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/cita/slots`, {
            params: {
                fecha
            },
            headers: {
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al obtener slots disponibles:", error.response?.data);
        return null;
    }
} 