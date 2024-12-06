import { Routes, Route } from "react-router-dom";
import { Home } from './Home/Home';
import CrearPaciente from './CreatePaciente/CrearPaciente';
import Paciente from './Paciente/Paciente';
import SearchPacientes from './SearchPacientes/SearchPacientes';
import CrearConsulta from './CreateConsulta/CrearConsulta';
import ConsultaDetalle from './ConsultaDetalle/ConsultaDetalle';
import Configuracion from './Configuracion/Configuracion';
import { PageLayout } from '../components/PageLayout';
import AuthWrapper from './AuthWrapper/AuthWrapper';
import AgendarCitaExterno from './AgendarCitaExterno/AgendarCitaExterno';
import DatosPaciente from './AgendarCitaExterno/DatosPaciente';
import ConfirmacionCita from './AgendarCitaExterno/ConfirmacionCita';
import Citas from './Citas/Citas';

export default function Pages() {

    return (
        <Routes>
            <Route element={<AuthWrapper />}>
                <Route element={<PageLayout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/crear-paciente" element={<CrearPaciente />} />
                        <Route path="/buscar-pacientes" element={<SearchPacientes />} />
                        <Route path="/paciente/:id" element={<Paciente />} />
                        <Route path="/crear-consulta/:pacienteId" element={<CrearConsulta />} />
                        <Route path="/consulta/:id" element={<ConsultaDetalle />} />
                        <Route path="/configuracion" element={<Configuracion />} />
                        <Route path="/citas" element={<Citas />} />
                </Route>
            </Route>
            <Route path="/agendar-cita/:consultoriourl" element={<AgendarCitaExterno />} />
            <Route path="/agendar-cita/:consultoriourl/datos" element={<DatosPaciente />} />
            <Route path="/agendar-cita/:consultoriourl/confirmacion" element={<ConfirmacionCita />} />
        </Routes>
    );
};
