import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export function CreateConsultorio(params){
    return ServerCalls.post(`${CONSULTORIO_API_URL}/consultorio`, params)
}