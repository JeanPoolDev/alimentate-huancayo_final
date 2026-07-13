import { useNavigate } from 'react-router-dom';
import AlimentoForm from '../components/alimentos/AlimentoForm';
import * as alimentoService from '../services/alimentoService';

export default function AlimentoNuevo() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    const { alimento } = await alimentoService.crear(data);
    navigate(`/alimentos/${alimento.id}`);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">Publicar alimento</h1>
      <AlimentoForm onSubmit={handleSubmit} submitLabel="Publicar" />
    </div>
  );
}
