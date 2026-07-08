import { NavLink } from 'react-router-dom'
import rabbitIcon from '../../talking-rabbit-icon.jpeg'

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/upload', label: 'Upload CSV' },
  { to: '/datasets', label: 'Datasets' },
  { to: '/chat', label: 'AI Chat' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/reports', label: 'Reports' },
]

export default function Navbar() {
  return (
    <header className="border-b border-white/10 bg-[#0D121F]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#00C48C]">
            <img src={rabbitIcon} alt="Talking Rabbitt icon" className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="text-lg font-semibold text-white">Talking Rabbitt</div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">BI Dashboard</div>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <NavLink
            to="/auth/login"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Login
          </NavLink>
          <NavLink
            to="/auth/register"
            className="rounded-full bg-[#00C48C] px-4 py-2 text-sm font-medium text-[#03110c] transition hover:bg-[#00A877]"
          >
            Register
          </NavLink>
        </div>
      </div>
    </header>
  )
}
