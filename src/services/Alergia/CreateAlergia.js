import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function CreateAlergia(alergia, tenantId) {
    try {
        const response = await ServerCalls.post(`${CONSULTORIO_API_URL}/alergia`, alergia, {
            headers: {
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error("Error al crear alergia:", error.response?.data);
        throw error;
    }
}
