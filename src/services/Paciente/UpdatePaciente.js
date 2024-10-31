import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function UpdatePaciente(paciente, tenantId) {
    try {
        const response = await ServerCalls.put(`${CONSULTORIO_API_URL}/paciente`, paciente, {
            headers: {
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al actualizar paciente:", error.response?.data);
        throw error; // Relanzar el error para que el componente lo maneje
    }
}
