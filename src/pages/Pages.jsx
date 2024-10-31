import { useEffect } from 'react';
import { Routes, Route } from "react-router-dom";
import { useMsal } from '@azure/msal-react';
import { msalInstanceCallback } from '../helpers/authHelper';
import { Home } from './Home/Home';
import CrearPaciente from './CreatePaciente/CrearPaciente';
import Paciente from './Paciente/Paciente';
import SearchPacientes from './SearchPacientes/SearchPacientes';
import CrearConsulta from './CreateConsulta/CrearConsulta';
import ConsultaDetalle from './ConsultaDetalle/ConsultaDetalle';

export default function Pages() {
    const { instance } = useMsal();
    useEffect(() => {
        const callbackId = instance.addEventCallback((event) => msalInstanceCallback(event));

        return () => {
            if (callbackId) {
                instance.removeEventCallback(callbackId);
            }
        };
    }, [instance]);

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/crear-paciente" element={<CrearPaciente />} />
            <Route path="/buscar-pacientes" element={<SearchPacientes />} />
            <Route path="/paciente/:id" element={<Paciente />} />
            <Route path="/crear-consulta/:pacienteId" element={<CrearConsulta />} />
            <Route path="/consulta/:id" element={<ConsultaDetalle />} />
        </Routes>
    );
};
