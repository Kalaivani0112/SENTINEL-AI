
import {
  Shield, LayoutDashboard, Radar, BellRing,
  Activity, Settings, CircleHelp, ChevronLeft
} from 'lucide-react'

const items = [
  { icon: LayoutDashboard, label: 'Overview' },
  { icon: Radar, label: 'Threat Analysis' },
  { icon: BellRing, label: 'Alerts', count: '12' },
  { icon: Activity, label: 'Network Activity' }
]

export default function Sidebar({ activePage, onNavigate }) {
  const bottomItems = [
    { icon: Settings, label: 'Settings' },
    { icon: CircleHelp, label: 'Help Center' }
  ]

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Shield size={21} /></div>
        <div>
          <strong>SENTINEL<span>AI</span></strong>
          <small>SECURITY COMMAND</small>
        </div>
      </div>

      <div className="workspace-label">WORKSPACE</div>

      <div className="workspace">
        <span className="workspace-dot" />
        Main Environment
        <ChevronLeft size={15} className="rotate" />
      </div>

      <nav>
        {items.map(({ icon: Icon, label, count }) => (
          <a
            href="#"
            key={label}
            className={`nav-item ${activePage === label ? 'active' : ''}`}
            onClick={e => {
              e.preventDefault()
              onNavigate(label)
            }}
          >
            <Icon size={18} />
            <span>{label}</span>
            {count && <em>{count}</em>}
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        {bottomItems.map(({ icon: Icon, label }) => (
          <a
            href="#"
            key={label}
            className={`nav-item ${activePage === label ? 'active' : ''}`}
            onClick={e => {
              e.preventDefault()
              onNavigate(label)
            }}
          >
            <Icon size={18} />
            <span>{label}</span>
          </a>
        ))}

        <div className="profile">
          <div className="avatar">SA</div>
          <div>
            <b>Security Analyst</b>
            <small>Admin workspace</small>
          </div>
          <span className="online-dot" />
        </div>
      </div>
    </aside>
  )
}
