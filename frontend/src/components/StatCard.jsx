import { ArrowUpRight } from 'lucide-react'
export default function StatCard({icon:Icon,label,value,note,tone}){return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note"><ArrowUpRight size={14}/>{note}</div></div>}
