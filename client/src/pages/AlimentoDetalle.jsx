import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import Input from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
import { useFetch } from '../hooks/useFetch';
import { formatDate } from '../utils/formatDate';
import * as alimentoService from '../services/alimentoService';
import * as solicitudService from '../services/solicitudService';

export default function AlimentoDetalle() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data, loading, error } = useFetch(() => alimentoService.obtener(id), [id]);
  const [cantidad, setCantidad] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorForm, setErrorForm] = useState('');

  if (loading) return <p className="p-8 text-center text-sm text-gray-500">Cargando...</p>;
  if (error || !data?.alimento)
    return <p className="p-8 text-center text-sm text-red-500">{error || 'Alimento no encontrado'}</p>;

  const alimento = data.alimento;
  const esDueno = user && (user.id === alimento.user_id || user.role === 'admin');
  const puedeSolicitar = user?.role === 'receptor' && alimento.estado === 'disponible';

  const handleEliminar = async () => {
    if (!window.confirm('¿Eliminar este alimento?')) return;
    await alimentoService.eliminar(alimento.id);
    navigate('/mis-alimentos');
  };

  const handleSolicitar = async (e) => {
    e.preventDefault();
    setErrorForm('');
    setEnviando(true);
    try {
      await solicitudService.crear({
        alimento_id: alimento.id,
        cantidad_solicitada: cantidad,
        mensaje,
      });
      setFeedback('¡Solicitud enviada! El donante revisará tu pedido.');
    } catch (err) {
      setErrorForm(err.response?.data?.error || 'No se pudo enviar la solicitud');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link to="/alimentos-disponibles" className="text-sm text-brand-700 hover:underline">
        ← Volver a alimentos
      </Link>

      <div className="mt-4 overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="h-64 w-full bg-gray-100">
          {alimento.foto ? (
            <img src={alimento.foto} alt={alimento.nombre} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-6xl">🍽️</div>
          )}
        </div>
        <div className="space-y-3 p-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">{alimento.nombre}</h1>
            <Badge estado={alimento.estado} />
          </div>
          <p className="text-sm text-gray-500">{alimento.categoria?.nombre}</p>
          {alimento.descripcion && <p className="text-gray-700">{alimento.descripcion}</p>}
          <p className="text-sm text-gray-700">
            Cantidad disponible: {alimento.cantidad} {alimento.unidad_medida}
          </p>
          <p className="text-sm text-gray-700">
            Vence: {formatDate(alimento.fecha_vencimiento)}
          </p>
          {alimento.condiciones && (
            <p className="text-sm text-gray-500">Condiciones: {alimento.condiciones}</p>
          )}
          {alimento.donante && (
            <p className="text-sm text-gray-500">
              Donante: {alimento.donante.name} ({alimento.donante.organizacion || alimento.donante.email})
            </p>
          )}

          {esDueno && (
            <div className="flex gap-2 pt-4">
              <Link to={`/alimentos/${alimento.id}/editar`}>
                <Button variant="secondary">Editar</Button>
              </Link>
              <Button variant="danger" onClick={handleEliminar}>
                Eliminar
              </Button>
            </div>
          )}
        </div>
      </div>

      {puedeSolicitar && (
        <div className="mt-6 rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Solicitar este alimento</h2>
          <Alert type="success">{feedback}</Alert>
          <Alert type="error">{errorForm}</Alert>
          {!feedback && (
            <form onSubmit={handleSolicitar} className="flex flex-col gap-4">
              <Input
                label="Cantidad solicitada"
                type="number"
                step="0.01"
                min="0.01"
                max={alimento.cantidad}
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                required
              />
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Mensaje (opcional)</label>
                <textarea
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  rows={3}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>
              <Button type="submit" disabled={enviando}>
                {enviando ? 'Enviando...' : 'Enviar solicitud'}
              </Button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
