import Sidebar from '../components/layout/Sidebar';
import SolicitudList from '../components/solicitudes/SolicitudList';
import { useFetch } from '../hooks/useFetch';
import * as solicitudService from '../services/solicitudService';

export default function SolicitudesRecibidas() {
  const { data, loading, reload } = useFetch(() => solicitudService.recibidas(), []);

  const getAcciones = (solicitud) => {
    if (solicitud.estado !== 'pendiente') return [];
    return [
      {
        label: 'Aprobar',
        onClick: async (s) => {
          await solicitudService.aprobar(s.id);
          reload();
        },
      },
      {
        label: 'Rechazar',
        variant: 'danger',
        onClick: async (s) => {
          await solicitudService.rechazar(s.id);
          reload();
        },
      },
    ];
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <Sidebar />
      <div className="flex-1 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Solicitudes recibidas</h1>
        {loading ? (
          <p className="text-center text-sm text-gray-500">Cargando...</p>
        ) : (
          <SolicitudList
            solicitudes={data?.solicitudes}
            getAcciones={getAcciones}
            emptyMessage="Aún no has recibido solicitudes."
          />
        )}
      </div>
    </div>
  );
}
