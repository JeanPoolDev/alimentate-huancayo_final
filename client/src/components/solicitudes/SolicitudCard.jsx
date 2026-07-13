import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { formatDateTime } from '../../utils/formatDate';

export default function SolicitudCard({ solicitud, acciones = [] }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <h4 className="font-semibold text-gray-900">{solicitud.alimento?.nombre}</h4>
          <Badge estado={solicitud.estado} />
        </div>
        <p className="text-sm text-gray-500">
          Cantidad solicitada: {solicitud.cantidad_solicitada}
        </p>
        {solicitud.receptor?.name && (
          <p className="text-sm text-gray-500">Receptor: {solicitud.receptor.name}</p>
        )}
        {solicitud.mensaje && <p className="text-sm text-gray-600">"{solicitud.mensaje}"</p>}
        <p className="text-xs text-gray-400">Solicitado: {formatDateTime(solicitud.created_at)}</p>
      </div>
      {acciones.length > 0 && (
        <div className="flex gap-2">
          {acciones.map((accion) => (
            <Button
              key={accion.label}
              variant={accion.variant || 'primary'}
              onClick={() => accion.onClick(solicitud)}
            >
              {accion.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
