import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetConsultaById(consultaId, tenantId) {
    return ServerCalls
        .get(`${CONSULTORIO_API_URL}/consulta/${consultaId}`, {
            headers: {
                tenantId
            }
        })
        .then((response) => {
            return response;
        })
        .catch((error) => {
            console.error("Error al obtener detalles de la consulta:", error.response?.data);
            return null;
        });
}
