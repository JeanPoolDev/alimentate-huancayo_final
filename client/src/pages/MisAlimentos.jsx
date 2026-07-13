import { Link } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import AlimentoList from '../components/alimentos/AlimentoList';
import Button from '../components/ui/Button';
import { useFetch } from '../hooks/useFetch';
import * as alimentoService from '../services/alimentoService';

export default function MisAlimentos() {
  const { data, loading } = useFetch(() => alimentoService.misAlimentos(), []);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <Sidebar />
      <div className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Mis alimentos</h1>
          <Link to="/alimentos/nuevo">
            <Button>+ Publicar alimento</Button>
          </Link>
        </div>

        {loading ? (
          <p className="text-center text-sm text-gray-500">Cargando...</p>
        ) : (
          <AlimentoList
            alimentos={data?.alimentos}
            emptyMessage="Aún no has publicado alimentos."
          />
        )}
      </div>
    </div>
  );
}
