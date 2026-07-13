import { useNavigate, useParams } from 'react-router-dom';
import AlimentoForm from '../components/alimentos/AlimentoForm';
import { useFetch } from '../hooks/useFetch';
import * as alimentoService from '../services/alimentoService';

export default function AlimentoEditar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading } = useFetch(() => alimentoService.obtener(id), [id]);

  const handleSubmit = async (form) => {
    await alimentoService.actualizar(id, form);
    navigate(`/alimentos/${id}`);
  };

  if (loading) return <p className="p-8 text-center text-sm text-gray-500">Cargando...</p>;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">Editar alimento</h1>
      <AlimentoForm initialData={data.alimento} onSubmit={handleSubmit} submitLabel="Guardar cambios" />
    </div>
  );
}
