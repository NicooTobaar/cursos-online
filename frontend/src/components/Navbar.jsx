import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export function Navbar() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar__marca">
        <span className="navbar__logo">Lectiva<span>.</span></span>
      </div>

      <ul className="navbar__links">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--activo' : ''}`}
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/cursos"
            className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--activo' : ''}`}
          >
            Cursos
          </NavLink>
        </li>
        {isAdmin && (
          <li>
            <NavLink
              to="/instructores"
              className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--activo' : ''}`}
            >
              Instructores
            </NavLink>
          </li>
        )}
        <li>
          <NavLink
            to="/inscripciones"
            className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--activo' : ''}`}
          >
            {isAdmin ? 'Inscripciones' : 'Mi progreso'}
          </NavLink>
        </li>
      </ul>

      <div className="navbar__usuario">
        <div className="navbar__perfil">
          <span className="navbar__nombre">{user?.username}</span>
          <span className="navbar__rol">{isAdmin ? 'Instructor / Admin' : 'Estudiante'}</span>
        </div>
        <button className="navbar__salir" onClick={logout}>
          Cerrar sesión
        </button>
      </div>
    </nav>
  );
}
