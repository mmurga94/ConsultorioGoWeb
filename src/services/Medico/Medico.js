import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function getMedico(consultorioId) {
    try {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/medico`, {
            headers: {
                tenantId: consultorioId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al obtener información del médico:", error);
        throw error;
    }
}

export async function upsertMedico(data, consultorioId) {
    try {
        const response = await ServerCalls.put(`${CONSULTORIO_API_URL}/medico`, data, {
            headers: {
                tenantId: consultorioId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al actualizar información del médico:", error);
        throw error;
    }
} 