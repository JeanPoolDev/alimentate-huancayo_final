import Sidebar from '../../components/layout/Sidebar';
import Button from '../../components/ui/Button';
import DonacionesChart from '../../components/dashboard/DonacionesChart';
import { useFetch } from '../../hooks/useFetch';
import * as userService from '../../services/userService';

export default function Reportes() {
  const { data, loading } = useFetch(() => userService.reportes(), []);

  const handleExportar = () => {
    const token = localStorage.getItem('token');
    fetch(userService.exportarReporteUrl(), {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'reporte-donaciones.csv';
        a.click();
        window.URL.revokeObjectURL(url);
      });
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <Sidebar />
      <div className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Reportes</h1>
          <Button onClick={handleExportar}>Exportar CSV</Button>
        </div>

        {loading ? (
          <p className="text-center text-sm text-gray-500">Cargando...</p>
        ) : (
          <DonacionesChart
            porCategoria={data?.porCategoria}
            donacionesPorMes={data?.donacionesPorMes}
          />
        )}
      </div>
    </div>
  );
}
