import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import { formatDate } from '../../utils/formatDate';

export default function AlimentoCard({ alimento }) {
  return (
    <Link
      to={`/alimentos/${alimento.id}`}
      className="flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="h-40 w-full bg-gray-100">
        {alimento.foto ? (
          <img
            src={alimento.foto}
            alt={alimento.nombre}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl">🍽️</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900">{alimento.nombre}</h3>
          <Badge estado={alimento.estado} />
        </div>
        <p className="text-sm text-gray-500">{alimento.categoria?.nombre}</p>
        <p className="text-sm text-gray-700">
          {alimento.cantidad} {alimento.unidad_medida}
        </p>
        <p className="mt-auto text-xs text-gray-400">
          Vence: {formatDate(alimento.fecha_vencimiento)}
        </p>
        {alimento.donante && (
          <p className="text-xs text-gray-400">Donante: {alimento.donante.name}</p>
        )}
      </div>
    </Link>
  );
}
