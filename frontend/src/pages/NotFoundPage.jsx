import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="estado">
      <div className="estado__icono">🧭</div>
      <h3 className="estado__titulo">Página no encontrada</h3>
      <p className="estado__texto">La ruta que buscas no existe.</p>
      <Link to="/" className="boton boton--primario boton--sm" style={{ marginTop: '1rem' }}>
        Volver al inicio
      </Link>
    </div>
  );
}
