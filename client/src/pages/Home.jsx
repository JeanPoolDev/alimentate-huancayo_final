import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Conectamos alimentos <span className="text-brand-600">excedentes</span> con quienes
            más los necesitan
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Plataforma que une a mercados, restaurantes y supermercados de Huancayo con comedores
            populares, albergues y organizaciones sociales, para reducir el desperdicio de
            alimentos y combatir la inseguridad alimentaria.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/register">
              <Button className="px-6 py-3 text-base">Quiero donar alimentos</Button>
            </Link>
            <Link to="/alimentos-disponibles">
              <Button variant="outline" className="px-6 py-3 text-base">
                Ver alimentos disponibles
              </Button>
            </Link>
          </div>
        </div>
        <div className="flex justify-center text-9xl">🥗</div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          { icon: '🏪', title: 'Donantes', text: 'Mercados, restaurantes y panaderías publican alimentos disponibles.' },
          { icon: '🤝', title: 'Solicitudes', text: 'Comedores y albergues solicitan y coordinan la entrega.' },
          { icon: '📊', title: 'Impacto', text: 'Métricas de alimentos rescatados y desperdicio reducido.' },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border bg-white p-6 text-center shadow-sm">
            <div className="text-4xl">{item.icon}</div>
            <h3 className="mt-2 font-semibold text-gray-900">{item.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
