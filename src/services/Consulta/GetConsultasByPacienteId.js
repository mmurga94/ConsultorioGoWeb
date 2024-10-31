import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetConsultasByPacienteId(pacienteId, tenantId) {
    return ServerCalls
        .get(`${CONSULTORIO_API_URL}/consulta/paciente/${pacienteId}`, {
            headers: {
                tenantId
            }
        })
        .then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Error al obtener consultas del paciente:", error.response?.data);
            return [];
        });
}
