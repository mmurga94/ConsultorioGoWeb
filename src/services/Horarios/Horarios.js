import { ServerCalls } from "../server";
import { CONSULTORIO_API_URL } from "../../config";

export const getHorariosDisponibles = (tenantId) => {
  return ServerCalls.get(`${CONSULTORIO_API_URL}/HorarioDisponible`, {
    headers: {
      tenantId
    }
  });
};

export const upsertHorariosDisponibles = (horarios, tenantId) => {
  return ServerCalls.post(`${CONSULTORIO_API_URL}/HorarioDisponible`, horarios, {
    headers: {
      tenantId
    }
  });
}; 