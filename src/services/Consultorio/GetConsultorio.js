import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export async function GetConsultorio() {
    return ServerCalls
            .get(`${CONSULTORIO_API_URL}/consultorio/user`)
            .then((response) => {
                return response
            })
            .catch((error) => {
                console.log(error)
                return null
            })
}