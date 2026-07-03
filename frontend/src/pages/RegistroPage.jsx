import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Alerta } from '../components/Estado';
import '../styles/auth.css';

export function RegistroPage() {
  const { register, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', email: '', password: '', rol: 'ROLE_USER' });
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (!loading && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  function actualizar(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setExito('');

    if (!form.username.trim() || !form.email.trim() || !form.password) {
      setError('Completa todos los campos obligatorios.');
      return;
    }
    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setEnviando(true);
    try {
      await register(form.username.trim(), form.password, form.email.trim(), form.rol);
      setExito('Cuenta creada con éxito. Ya puedes iniciar sesión.');
      setTimeout(() => navigate('/login', { replace: true }), 1200);
    } catch (err) {
      setError(err.message || 'No se pudo completar el registro.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="auth-pagina">
      <div className="auth-tarjeta">
        <div className="auth-tarjeta__eyebrow">Lectiva</div>
        <h1 className="auth-tarjeta__titulo">Crea tu cuenta</h1>
        <p className="auth-tarjeta__subtitulo">
          Regístrate como estudiante para inscribirte en cursos, o como administrador para gestionarlos.
        </p>

        <Alerta tipo="error">{error}</Alerta>
        <Alerta tipo="exito">{exito}</Alerta>

        <form onSubmit={handleSubmit} noValidate>
          <div className="campo">
            <label htmlFor="username">Usuario</label>
            <input
              id="username"
              type="text"
              value={form.username}
              onChange={(e) => actualizar('username', e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="campo">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => actualizar('email', e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="campo">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={(e) => actualizar('password', e.target.value)}
              autoComplete="new-password"
            />
          </div>

          <div className="campo">
            <label htmlFor="rol">Tipo de cuenta</label>
            <select id="rol" value={form.rol} onChange={(e) => actualizar('rol', e.target.value)}>
              <option value="ROLE_USER">Estudiante</option>
              <option value="ROLE_ADMIN">Instructor / Administrador</option>
            </select>
          </div>

          <button type="submit" className="boton boton--primario" disabled={enviando}>
            {enviando ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>

        <p className="auth-tarjeta__pie">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
