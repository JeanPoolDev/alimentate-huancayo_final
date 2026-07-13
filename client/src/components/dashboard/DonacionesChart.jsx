import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DonacionesChart({ porCategoria = [], donacionesPorMes = [] }) {
  const dataCategoria = {
    labels: porCategoria.map((c) => c.categoria),
    datasets: [
      {
        label: 'Alimentos por categoría',
        data: porCategoria.map((c) => Number(c.total)),
        backgroundColor: '#16a34a',
      },
    ],
  };

  const dataMes = {
    labels: donacionesPorMes.map((d) => d.mes),
    datasets: [
      {
        label: 'Donaciones entregadas por mes',
        data: donacionesPorMes.map((d) => Number(d.total)),
        backgroundColor: '#22c55e',
      },
    ],
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <h3 className="mb-2 text-sm font-semibold text-gray-700">Alimentos por categoría</h3>
        <Bar data={dataCategoria} options={{ responsive: true }} />
      </div>
      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <h3 className="mb-2 text-sm font-semibold text-gray-700">Donaciones entregadas por mes</h3>
        <Bar data={dataMes} options={{ responsive: true }} />
      </div>
    </div>
  );
}
