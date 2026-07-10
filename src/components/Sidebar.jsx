import { NavLink } from 'react-router-dom'
import { USUARIO } from '../config'

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/clases', label: 'Mis Clases' },
  { to: '/docentes', label: 'Docentes' },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__user">
        <p>Usuario: {USUARIO.nombre}</p>
      </div>

      <nav className="sidebar__nav">
        <ul>
          {links.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  'sidebar__link' + (isActive ? ' sidebar__link--active' : '')
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

      </nav>
    </aside>
  )
}

export default Sidebar
