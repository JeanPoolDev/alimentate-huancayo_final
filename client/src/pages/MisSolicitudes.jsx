import Sidebar from '../components/layout/Sidebar';
import SolicitudList from '../components/solicitudes/SolicitudList';
import { useFetch } from '../hooks/useFetch';
import * as solicitudService from '../services/solicitudService';

export default function MisSolicitudes() {
  const { data, loading, reload } = useFetch(() => solicitudService.misSolicitudes(), []);

  const getAcciones = (solicitud) => {
    const acciones = [];
    if (solicitud.estado === 'aprobada') {
      acciones.push({
        label: 'Confirmar recepción',
        onClick: async (s) => {
          await solicitudService.confirmar(s.id);
          reload();
        },
      });
    }
    if (['pendiente', 'aprobada'].includes(solicitud.estado)) {
      acciones.push({
        label: 'Cancelar',
        variant: 'danger',
        onClick: async (s) => {
          await solicitudService.cancelar(s.id);
          reload();
        },
      });
    }
    return acciones;
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <Sidebar />
      <div className="flex-1 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Mis solicitudes</h1>
        {loading ? (
          <p className="text-center text-sm text-gray-500">Cargando...</p>
        ) : (
          <SolicitudList
            solicitudes={data?.solicitudes}
            getAcciones={getAcciones}
            emptyMessage="Aún no has solicitado alimentos."
          />
        )}
      </div>
    </div>
  );
}
