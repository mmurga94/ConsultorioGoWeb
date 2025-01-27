import { ServerCalls } from '../server';
import { CONSULTORIO_API_URL } from '../../config';

export const getConfiguracionCita = async (tenantId) => {
    try {
        const response = await ServerCalls.get(`${CONSULTORIO_API_URL}/ConfiguracionCita`, {
            headers: {
                tenantId
            }
        });
        return response;
    } catch (error) {
        console.error('Error al obtener la configuración de citas:', error);
        throw error;
    }
};

export const setConfiguracionCita = async (configuracion, tenantId) => {
    try {
        const response = await ServerCalls.put(`${CONSULTORIO_API_URL}/ConfiguracionCita`, {
            ...configuracion
        }, { headers: {
            tenantId
        }});
        return response.data;
    } catch (error) {
        console.error('Error al guardar la configuración de citas:', error);
        throw error;
    }
}; 