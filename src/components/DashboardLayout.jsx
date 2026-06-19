import { NavLink, Outlet } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

function DashboardLayout() {
  const { theme, user, logout, toggleTheme } = useAppContext();

  return (
    <div className={`app ${theme}`}>
      <aside className="sidebar">
        <h2>Admin Panel</h2>

        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/users">Users</NavLink>
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p>Welcome</p>
            <h1>{user?.name}</h1>
          </div>

          <div>
            <button onClick={toggleTheme}>Change Theme</button>
            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;