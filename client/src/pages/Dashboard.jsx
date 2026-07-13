import Sidebar from '../components/layout/Sidebar';
import StatsCard from '../components/dashboard/StatsCard';
import { useAuth } from '../hooks/useAuth';
import { useFetch } from '../hooks/useFetch';
import * as alimentoService from '../services/alimentoService';
import * as solicitudService from '../services/solicitudService';

export default function Dashboard() {
  const { user } = useAuth();
  const esDonante = user?.role === 'donante' || user?.role === 'admin';

  const { data: alimentosData } = useFetch(
    () => (esDonante ? alimentoService.misAlimentos() : Promise.resolve({ alimentos: [] })),
    [esDonante]
  );
  const { data: solicitudesData } = useFetch(
    () =>
      user?.role === 'receptor'
        ? solicitudService.misSolicitudes()
        : esDonante
        ? solicitudService.recibidas()
        : Promise.resolve({ solicitudes: [] }),
    [user?.role]
  );

  const alimentos = alimentosData?.alimentos || [];
  const solicitudes = solicitudesData?.solicitudes || [];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <Sidebar />
      <div className="flex-1 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Hola, {user?.name} 👋</h1>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {esDonante && (
            <StatsCard label="Alimentos publicados" value={alimentos.length} icon="🍽️" />
          )}
          {esDonante && (
            <StatsCard
              label="Disponibles"
              value={alimentos.filter((a) => a.estado === 'disponible').length}
              icon="✅"
            />
          )}
          <StatsCard
            label={user?.role === 'receptor' ? 'Mis solicitudes' : 'Solicitudes recibidas'}
            value={solicitudes.length}
            icon="📨"
          />
          <StatsCard
            label="Pendientes"
            value={solicitudes.filter((s) => s.estado === 'pendiente').length}
            icon="⏳"
          />
        </div>
      </div>
    </div>
  );
}
