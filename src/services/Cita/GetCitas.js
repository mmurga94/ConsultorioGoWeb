import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetCitas(fechaInicial, fechaFinal, tenantId) {
    try {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/cita`, {
            params: {
                fechaInicial,
                fechaFinal
            },
            headers: {
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al obtener citas:", error.response?.data);
        throw error;
    }
} 