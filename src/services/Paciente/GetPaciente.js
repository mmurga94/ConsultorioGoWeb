import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetPaciente(id, tenantId) {
    return ServerCalls
        .get(`${CONSULTORIO_API_URL}/paciente`, {
            params: {
                id
            },
            headers: {
                tenantId
            }
        })
        .then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Error al obtener paciente:", error.response?.data);
            return null;
        });
}
