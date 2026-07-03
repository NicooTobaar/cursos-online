import './Estado.css';

export function Cargando({ texto = 'Cargando…' }) {
  return (
    <div className="estado">
      <div className="estado__icono">⏳</div>
      <p className="estado__texto">{texto}</p>
    </div>
  );
}

export function EstadoVacio({ titulo, texto, icono = '📭' }) {
  return (
    <div className="estado">
      <div className="estado__icono">{icono}</div>
      <h3 className="estado__titulo">{titulo}</h3>
      {texto && <p className="estado__texto">{texto}</p>}
    </div>
  );
}

export function Alerta({ tipo = 'error', children }) {
  if (!children) return null;
  return <div className={`alerta alerta--${tipo}`}>{children}</div>;
}
