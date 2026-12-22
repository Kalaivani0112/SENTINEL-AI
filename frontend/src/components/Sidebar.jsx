import { Shield, LayoutDashboard, Radar, BellRing, Activity, Settings, CircleHelp, ChevronLeft } from 'lucide-react'
const items = [[LayoutDashboard,'Overview',true],[Radar,'Threat Analysis'],[BellRing,'Alerts',false,'12'],[Activity,'Network Activity']]
export default function Sidebar(){return <aside className="sidebar">
  <div className="brand"><div className="brand-mark"><Shield size={21}/></div><div><strong>SENTINEL<span>AI</span></strong><small>SECURITY COMMAND</small></div></div>
  <div className="workspace-label">WORKSPACE</div><div className="workspace"><span className="workspace-dot"/> Main Environment <ChevronLeft size={15} className="rotate"/></div>
  <nav>{items.map(([Icon,label,active,count])=><a className={`nav-item ${active?'active':''}`} href="#" key={label} onClick={e=>e.preventDefault()}><Icon size={18}/><span>{label}</span>{count&&<em>{count}</em>}</a>)}</nav>
  <div className="sidebar-bottom"><a className="nav-item" href="#" onClick={e=>e.preventDefault()}><Settings size={18}/>Settings</a><a className="nav-item" href="#" onClick={e=>e.preventDefault()}><CircleHelp size={18}/>Help center</a>
  <div className="profile"><div className="avatar">SA</div><div><b>Security Analyst</b><small>Admin workspace</small></div><span className="online-dot"/></div></div>
</aside>}
