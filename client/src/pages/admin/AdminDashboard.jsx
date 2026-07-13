import Sidebar from '../../components/layout/Sidebar';
import StatsCard from '../../components/dashboard/StatsCard';
import { useFetch } from '../../hooks/useFetch';
import * as userService from '../../services/userService';

export default function AdminDashboard() {
  const { data, loading, error } = useFetch(() => userService.dashboard(), []);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <Sidebar />
      <div className="flex-1 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Panel de administración</h1>

        {loading && <p className="text-center text-sm text-gray-500">Cargando...</p>}
        {error && <p className="text-center text-sm text-red-500">{error}</p>}

        {data && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <StatsCard label="Donantes" value={data.totalDonantes} icon="🏪" />
            <StatsCard label="Receptores" value={data.totalReceptores} icon="🤝" />
            <StatsCard label="Alimentos publicados" value={data.totalAlimentos} icon="🍽️" />
            <StatsCard label="Disponibles" value={data.alimentosDisponibles} icon="✅" />
            <StatsCard label="Solicitudes totales" value={data.totalSolicitudes} icon="📨" />
            <StatsCard label="Entregadas" value={data.solicitudesEntregadas} icon="📦" />
            <StatsCard label="Kg rescatados" value={data.kgRescatados} icon="⚖️" />
          </div>
        )}
      </div>
    </div>
  );
}
