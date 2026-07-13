import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-6xl">🥲</p>
      <h1 className="text-2xl font-bold text-gray-900">Página no encontrada</h1>
      <p className="text-gray-500">La página que buscas no existe o fue movida.</p>
      <Link to="/">
        <Button>Volver al inicio</Button>
      </Link>
    </div>
  );
}
