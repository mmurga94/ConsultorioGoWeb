import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function CreatePaciente(createPacienteDto, tenantId) {
    try {
        const response = await ServerCalls.post(`${CONSULTORIO_API_URL}/paciente`, createPacienteDto, {
            headers: {
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al crear paciente:", error.response?.data);
        throw error; // Relanzar el error para que el componente lo maneje
    }
}
