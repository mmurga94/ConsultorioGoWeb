import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetAlergiasByPacienteId(pacienteId, tenantId) {
    return ServerCalls
        .get(`${CONSULTORIO_API_URL}/alergia/paciente/${pacienteId}`, {
            headers: {
                tenantId
            }
        })
        .then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Error al obtener alergias del paciente:", error.response?.data);
            return [];
        });
}
