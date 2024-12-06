import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetConsultorioIdByCitasPublicUrl(citasPublicUrl) {
    try {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/consultorio/ConsultorioId`, {
            params: {
                citasPublicUrl
            }
        });
        return response;
    } catch (error) {
        console.error("Error al obtener ID del consultorio:", error.response?.data);
        return null;
    }
} 