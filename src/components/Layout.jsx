import { NavLink, Outlet, Link } from 'react-router-dom'
import {
  MdDashboard,
  MdSwapHoriz,
  MdAccountBalance,
  MdBarChart,
  MdAdd,
  MdSavings,
  MdTrendingUp,
} from 'react-icons/md'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const navLinks = [
  { to: '/dashboard',   label: 'Dashboard',    icon: <MdDashboard /> },
  { to: '/transactions', label: 'Transactions', icon: <MdSwapHoriz /> },
  { to: '/budget',      label: 'Budget',        icon: <MdAccountBalance /> },
  { to: '/analytics',   label: 'Analytics',     icon: <MdBarChart /> },
]

export default function Layout() {
  return (
    <div className="app-layout">
      <div className="mobile-topbar">
        <Link to="/dashboard" className="mobile-brand">
          <span className="sidebar-logo-icon"><MdAccountBalance /></span>
          FinTrack
        </Link>
        <Link to="/transactions/new" className="mobile-add-btn">
          <MdAdd />
        </Link>
      </div>

      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon"><MdAccountBalance /></div>
          <div>
            <strong>FinTrack</strong>
            <span>personal finance OS</span>
          </div>
        </div>

        <div className="sidebar-panel">
          <div className="sidebar-panel-label">This Month</div>
          <div className="sidebar-panel-value">Stay budget-aware</div>
          <div className="sidebar-panel-copy">
            Track daily spending, recurring charges, and where your cash actually goes.
          </div>
          <div className="sidebar-panel-stats">
            <div>
              <MdSavings />
              <span>Budget</span>
            </div>
            <div>
              <MdTrendingUp />
              <span>Insights</span>
            </div>
          </div>
        </div>

        <div className="sidebar-section-label">Menu</div>
        <nav className="sidebar-nav">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {l.icon}
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-cta">
          <Link to="/transactions/new">
            <MdAdd style={{ fontSize: '1.1rem' }} />
            Add Transaction
          </Link>
        </div>
      </aside>

      <main className="main-content">
        <div className="page-shell">
          <div className="page-shell-glow page-shell-glow-a" />
          <div className="page-shell-glow page-shell-glow-b" />
          <div className="page-shell-content">
            <Outlet />
          </div>
        </div>
      </main>

      <nav className="mobile-bottom-nav">
        {navLinks.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}>
            {l.icon}
            <span>{l.label}</span>
          </NavLink>
        ))}
      </nav>

      <ToastContainer
        position="bottom-right"
        theme="dark"
        autoClose={2500}
        toastStyle={{ background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text)' }}
      />
    </div>
  )
}
