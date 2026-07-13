const estilos = {
  disponible: 'bg-brand-100 text-brand-800',
  reservado: 'bg-amber-100 text-amber-800',
  entregado: 'bg-blue-100 text-blue-800',
  vencido: 'bg-gray-200 text-gray-600',
  pendiente: 'bg-amber-100 text-amber-800',
  aprobada: 'bg-blue-100 text-blue-800',
  rechazada: 'bg-red-100 text-red-800',
  entregada: 'bg-brand-100 text-brand-800',
  cancelada: 'bg-gray-200 text-gray-600',
};

export default function Badge({ estado }) {
  const clase = estilos[estado] || 'bg-gray-100 text-gray-700';
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${clase}`}>
      {estado}
    </span>
  );
}
