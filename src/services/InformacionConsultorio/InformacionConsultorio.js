import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function getInformacionConsultorio(consultorioId) {
    try {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/InformacionConsultorio`, {
            headers: {
                tenantId: consultorioId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al obtener información del consultorio:", error);
        throw error;
    }
}

export async function setInformacionConsultorio(data, consultorioId) {
    try {
        const response = await ServerCalls.put(`${CONSULTORIO_API_URL}/InformacionConsultorio`, data, {
            headers: {
                tenantId: consultorioId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al actualizar información del consultorio:", error);
        throw error;
    }
} 