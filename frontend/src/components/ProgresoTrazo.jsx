import './ProgresoTrazo.css';

const RADIO = 22;
const CIRCUNFERENCIA = 2 * Math.PI * RADIO;

export function ProgresoTrazo({ porcentaje = 0, tamano = 56 }) {
  const valor = Math.max(0, Math.min(100, porcentaje));
  const desplazamiento = CIRCUNFERENCIA - (valor / 100) * CIRCUNFERENCIA;
  const completo = valor >= 100;

  return (
    <div className="progreso-trazo">
      <svg
        className="progreso-trazo__svg"
        width={tamano}
        height={tamano}
        viewBox="0 0 56 56"
        role="img"
        aria-label={`Progreso: ${valor}%`}
      >
        <circle className="progreso-trazo__fondo" cx="28" cy="28" r={RADIO} />
        <circle
          className={`progreso-trazo__valor${completo ? ' progreso-trazo__valor--completo' : ''}`}
          cx="28"
          cy="28"
          r={RADIO}
          strokeDasharray={CIRCUNFERENCIA}
          strokeDashoffset={desplazamiento}
          transform="rotate(-90 28 28)"
        />
        <text
          x="28"
          y="32"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fontFamily="Inter, sans-serif"
          fill="var(--color-ink)"
        >
          {valor}%
        </text>
      </svg>
    </div>
  );
}
