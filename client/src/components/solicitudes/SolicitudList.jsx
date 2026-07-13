import SolicitudCard from './SolicitudCard';

export default function SolicitudList({ solicitudes, getAcciones, emptyMessage = 'No hay solicitudes.' }) {
  if (!solicitudes || solicitudes.length === 0) {
    return <p className="py-8 text-center text-sm text-gray-500">{emptyMessage}</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {solicitudes.map((s) => (
        <SolicitudCard key={s.id} solicitud={s} acciones={getAcciones ? getAcciones(s) : []} />
      ))}
    </div>
  );
}
