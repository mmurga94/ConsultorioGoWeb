import CitaDetalle from '../CitaDetalle/CitaDetalle';

export default function CitasDelDia({ citasDelDia }){
    return (
        <>
            {
                citasDelDia?.map((cita) => (
                    <CitaDetalle key={cita.id} cita={cita} />
                ))
            }
        </>
    )   
}