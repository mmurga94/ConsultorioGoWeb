import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function CreateConsulta(consulta, tenantId) {
    try {
        const response = await ServerCalls.post(`${CONSULTORIO_API_URL}/consulta`, consulta, {
            headers: {
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al crear consulta:", error.response?.data);
        throw error; // Relanzar el error para que el componente lo maneje
    }
}
