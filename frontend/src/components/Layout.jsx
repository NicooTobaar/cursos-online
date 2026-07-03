import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import './Layout.css';

export function Layout() {
  return (
    <div className="layout">
      <Navbar />
      <div className="layout__contenido">
        <Outlet />
      </div>
    </div>
  );
}
