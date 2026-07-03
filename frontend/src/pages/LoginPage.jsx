import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Alerta } from '../components/Estado';
import '../styles/auth.css';

export function LoginPage() {
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (!loading && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Completa usuario y contraseña.');
      return;
    }

    setEnviando(true);
    try {
      await login(username.trim(), password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Usuario o contraseña incorrectos.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="auth-pagina">
      <div className="auth-tarjeta">
        <div className="auth-tarjeta__eyebrow">Lectiva</div>
        <h1 className="auth-tarjeta__titulo">Inicia sesión</h1>
        <p className="auth-tarjeta__subtitulo">
          Accede a tus cursos, módulos y progreso de aprendizaje.
        </p>

        <Alerta tipo="error">{error}</Alerta>

        <form onSubmit={handleSubmit} noValidate>
          <div className="campo">
            <label htmlFor="username">Usuario</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              placeholder="tu_usuario"
            />
          </div>

          <div className="campo">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="boton boton--primario" disabled={enviando}>
            {enviando ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>

        <p className="auth-tarjeta__pie">
          ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}
