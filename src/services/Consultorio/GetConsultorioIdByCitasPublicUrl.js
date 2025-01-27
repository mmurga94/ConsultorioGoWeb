import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetConsultorioIdByCitasPublicUrl(citasPublicUrl) {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/consultorio/ConsultorioId`, {
            params: {
                citasPublicUrl
            }
        });
        return response;
}