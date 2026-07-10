import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

const pageTitles = {
  '/': 'Asignación Clases',
  '/clases': 'Asignación Clases',
  '/docentes': 'Asignación Clases',
}

function Layout() {
  const location = useLocation()
  const title = pageTitles[location.pathname] ?? 'Asignación Clases'

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-shell__main">
        <Topbar title={title} />
        <main className="app-shell__content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
