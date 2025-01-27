import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetSlotsDisponibles(fecha, tenantId) {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/cita/slots`, {
            params: {
                fecha
            },
            headers: {
                tenantId
            }
        });
        return response;
} 