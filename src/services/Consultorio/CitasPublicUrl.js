import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function getCitasPublicUrl(consultorioId) {
    try {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/consultorio/CitasPublicUrl?tenantId=${consultorioId}`);
        return response;
    } catch (error) {
        console.error("Error al obtener URL de citas:", error);
        throw error;
    }
}

export async function setCitasPublicUrl(url, consultorioId) {
    try {
        const response = await ServerCalls.put(`${CONSULTORIO_API_URL}/consultorio/CitasPublicUrl`, JSON.stringify(url), {
            headers: {
                'Content-Type': 'application/json',
                tenantId: consultorioId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al actualizar URL de citas:", error);
        throw error;
    }
} 