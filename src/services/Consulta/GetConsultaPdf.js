import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetConsultaPdf(consultaId, tenantId) {
    try {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/consulta/pdf/${consultaId}`, {
            responseType: 'blob',
            headers: {
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al obtener el PDF de la consulta:", error.response?.data);
        throw error;
    }
}
