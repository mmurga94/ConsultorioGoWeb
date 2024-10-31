import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetPacientes(tipoDeDocumento, numeroDocumento, tenantId) {
    return ServerCalls
        .get(`${CONSULTORIO_API_URL}/paciente/buscar`, {
            params: {
                tipoDeDocumento,
                numeroDocumento
            },
            headers: {
                tenantId
            }
        })
        .then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Error al buscar pacientes:", error.response?.data);
            return [];
        });
}
