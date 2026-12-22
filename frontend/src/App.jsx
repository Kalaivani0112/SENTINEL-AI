
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ShieldCheck, Siren, Activity, Server,
  Search, RefreshCw, ArrowUpRight,
  Bell, ShieldAlert, Clock3, ChevronDown,
  Sun, Moon, Settings, CircleHelp,
  Radar, CheckCircle, AlertTriangle
} from 'lucide-react'

import Sidebar from './components/Sidebar'
import StatCard from './components/StatCard'
import ThreatChart from './components/ThreatChart'

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

const fallback = {
  metrics: {
    events_analyzed: 24891,
    threats_detected: 137,
    active_alerts: 12,
    protected_assets: 48
  },
  timeline: Array.from({ length: 12 }, (_, i) => ({
    time: `${String(i + 8).padStart(2, '0')}:00`,
    normal: 90 + (i * 7) % 40,
    anomalies: 5 + (i * 3) % 10
  })),
  alerts: [
    {
      id: 'EVT-2048',
      title: 'Repeated authentication failures',
      source: '10.24.8.16',
      severity: 'Critical',
      status: 'Investigating',
      time: '2 min ago'
    },
    {
      id: 'EVT-2047',
      title: 'Unusual outbound traffic volume',
      source: '10.24.5.91',
      severity: 'High',
      status: 'Open',
      time: '8 min ago'
    },
    {
      id: 'EVT-2046',
      title: 'New destination pattern observed',
      source: '10.24.2.44',
      severity: 'Medium',
      status: 'Review',
      time: '17 min ago'
    },
    {
      id: 'EVT-2045',
      title: 'Protocol distribution deviation',
      source: '10.24.7.20',
      severity: 'Low',
      status: 'Resolved',
      time: '31 min ago'
    }
  ],
  source: 'Sample telemetry'
}

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('sentinel-theme') || 'dark'
  )

  const [activePage, setActivePage] = useState('Overview')
  const [data, setData] = useState(fallback)
  const [apiState, setApiState] = useState('Connecting')
  const [loading, setLoading] = useState(false)

  const [analysis, setAnalysis] = useState(null)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    duration: 12,
    protocol: 'TCP',
    src_bytes: 1200,
    dst_bytes: 3400,
    packets: 18,
    failed_logins: 0,
    connection_rate: 3.2,
    unique_destinations: 2
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('sentinel-theme', theme)
  }, [theme])

  async function loadDashboard() {
    setLoading(true)

    try {
      const response = await fetch(`${API}/api/dashboard`)
      if (!response.ok) throw new Error('API unavailable')

      setData(await response.json())
      setApiState('Connected')
    } catch {
      setData(fallback)
      setApiState('Demo preview')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  async function runAnalysis(e) {
    e.preventDefault()
    setError('')
    setAnalysis(null)

    try {
      const body = {
        ...form,
        duration: Number(form.duration),
        src_bytes: Number(form.src_bytes),
        dst_bytes: Number(form.dst_bytes),
        packets: Number(form.packets),
        failed_logins: Number(form.failed_logins),
        connection_rate: Number(form.connection_rate),
        unique_destinations: Number(form.unique_destinations)
      }

      const response = await fetch(`${API}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (!response.ok) throw new Error('Analysis failed. Check input values.')

      setAnalysis(await response.json())
    } catch (err) {
      setError(err.message)
    }
  }

  const m = data.metrics

  function openAnalyzer() {
    setActivePage('Threat Analysis')
    setAnalysis(null)
    setError('')
  }

  function renderAlerts() {
    return (
      <section className="panel alerts-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent security alerts</h2>
            <p>Latest events requiring visibility</p>
          </div>
          <span className="api-pill">{data.alerts.length} SAMPLE EVENTS</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>EVENT</th>
                <th>DETECTION</th>
                <th>SOURCE</th>
                <th>SEVERITY</th>
                <th>STATUS</th>
                <th>TIME</th>
              </tr>
            </thead>
            <tbody>
              {data.alerts.map(a => (
                <tr key={a.id}>
                  <td className="event-id">{a.id}</td>
                  <td className="event-title">{a.title}</td>
                  <td className="source-ip">{a.source}</td>
                  <td>
                    <span className={`severity ${a.severity.toLowerCase()}`}>
                      {a.severity}
                    </span>
                  </td>
                  <td><span className="status-text">{a.status}</span></td>
                  <td className="time-cell">
                    <Clock3 size={13} /> {a.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel-footer">
          <span>Showing {data.alerts.length} sample alerts</span>
          <span>Simulated dashboard data</span>
        </div>
      </section>
    )
  }

  function renderAnalyzer() {
    return (
      <section className="panel analyzer">
        <div className="panel-heading">
          <div>
            <h2>Network flow analyzer</h2>
            <p>Enter authorized sample flow features for demo assessment.</p>
          </div>
        </div>

        <form onSubmit={runAnalysis} className="analyzer-form">
          {[
            ['duration', 'Duration (seconds)'],
            ['src_bytes', 'Source bytes'],
            ['dst_bytes', 'Destination bytes'],
            ['packets', 'Packets'],
            ['failed_logins', 'Failed logins'],
            ['connection_rate', 'Connection rate'],
            ['unique_destinations', 'Unique destinations']
          ].map(([key, label]) => (
            <label key={key}>
              {label}
              <input
                type="number"
                min="0"
                step="any"
                required
                value={form[key]}
                onChange={e =>
                  setForm({ ...form, [key]: e.target.value })
                }
              />
            </label>
          ))}

          <label>
            Protocol
            <select
              value={form.protocol}
              onChange={e =>
                setForm({ ...form, protocol: e.target.value })
              }
            >
              <option>TCP</option>
              <option>UDP</option>
              <option>ICMP</option>
            </select>
          </label>

          <button className="btn-primary" type="submit">
            <Search size={15} /> Run analysis
          </button>
        </form>

        {error && <div className="error-box">{error}</div>}

        {analysis && (
          <div className="analysis-result">
            <div>
              <span className={`severity ${analysis.result.severity.toLowerCase()}`}>
                {analysis.result.severity} risk
              </span>
              <h3>{analysis.result.status}</h3>
              <p>
                Risk indicator: <b>{analysis.result.risk_score}/100</b>
              </p>
            </div>

            <ul>
              {analysis.result.reasons.map(reason => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>

            <small>{analysis.result.disclaimer}</small>
          </div>
        )}
      </section>
    )
  }

  function renderOverview() {
    return (
      <>
        <motion.section
          className="welcome"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <div className="eyebrow">
              <span /> SECURITY INTELLIGENCE PLATFORM
            </div>
            <h1>Security <span>Overview</span></h1>
            <p>
              Monitor your environment, investigate anomalies,
              and stay ahead of emerging threats.
            </p>
          </div>

          <div className="welcome-actions">
            <button className="btn-secondary" onClick={loadDashboard}>
              <RefreshCw size={15} className={loading ? 'spin' : ''} />
              Refresh
            </button>
            <button className="btn-primary" onClick={openAnalyzer}>
              <ShieldAlert size={16} /> Analyze network flow
            </button>
          </div>
        </motion.section>

        <div className="notice">
          <div className="notice-icon"><ShieldCheck size={17} /></div>
          <div>
            <b>Demo environment active</b>
            <span>
              Dashboard events are simulated. Analyzer uses a rule-based demo engine.
            </span>
          </div>
          <span className="api-pill">
            {apiState === 'Connected' ? 'API CONNECTED' : 'DEMO MODE'}
          </span>
        </div>

        <section className="stats-grid">
          <StatCard icon={Activity} label="Events analyzed"
            value={m.events_analyzed.toLocaleString()}
            note="Sample telemetry" tone="cyan" />

          <StatCard icon={Siren} label="Threats detected"
            value={m.threats_detected.toLocaleString()}
            note="Simulated alerts" tone="violet" />

          <StatCard icon={ShieldAlert} label="Active alerts"
            value={m.active_alerts.toLocaleString()}
            note="Requires review" tone="red" />

          <StatCard icon={Server} label="Protected assets"
            value={m.protected_assets.toLocaleString()}
            note="Demo inventory" tone="green" />
        </section>

        <section className="panel-grid">
          <div className="panel chart-panel">
            <div className="panel-heading">
              <div>
                <h2>Network activity</h2>
                <p>Event volume over the last 12 hours</p>
              </div>
              <button className="select-chip">
                Last 12 hours <ChevronDown size={14} />
              </button>
            </div>

            <div className="legend">
              <span><i className="legend-cyan" /> Normal events</span>
              <span><i className="legend-violet" /> Anomalies</span>
            </div>

            <ThreatChart data={data.timeline} />
          </div>

          <div className="panel posture-panel">
            <div className="panel-heading">
              <div>
                <h2>Security posture</h2>
                <p>Illustrative environment summary</p>
              </div>
            </div>

            <div className="posture-ring">
              <div className="ring-inner">
                <ShieldCheck size={27} />
                <strong>Good</strong>
                <small>Demo status</small>
              </div>
            </div>

            <div className="posture-foot">
              <span><i className="legend-green" /> Baseline checks</span>
              <b>Monitoring</b>
            </div>
            <div className="posture-foot">
              <span><i className="legend-cyan" /> API status</span>
              <b>{apiState}</b>
            </div>
          </div>
        </section>

        {renderAlerts()}
      </>
    )
  }

  function renderNetworkActivity() {
    return (
      <>
        <section className="welcome">
          <div>
            <div className="eyebrow"><span /> LIVE DEMO TELEMETRY</div>
            <h1>Network <span>Activity</span></h1>
            <p>Visualize normal events and anomaly indicators.</p>
          </div>
          <button className="btn-secondary" onClick={loadDashboard}>
            <RefreshCw size={15} /> Refresh
          </button>
        </section>

        <div className="notice">
          <Activity size={18} />
          <div>
            <b>Network monitoring demo</b>
            <span>Illustrative sample data, not live packet capture.</span>
          </div>
        </div>

        <div className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h2>Network activity timeline</h2>
              <p>Event volume over the last 12 hours</p>
            </div>
          </div>
          <div className="legend">
            <span><i className="legend-cyan" /> Normal events</span>
            <span><i className="legend-violet" /> Anomalies</span>
          </div>
          <ThreatChart data={data.timeline} />
        </div>
      </>
    )
  }

  function renderSettings() {
    return (
      <section className="panel analyzer">
        <div className="panel-heading">
          <div>
            <h2><Settings size={19} /> Settings</h2>
            <p>Manage your dashboard appearance.</p>
          </div>
        </div>

        <div className="posture-foot">
          <span>Appearance</span>
          <b>{theme === 'dark' ? 'Dark mode' : 'Light mode'}</b>
        </div>

        <div className="welcome-actions">
          <button className="btn-secondary"
            onClick={() => setTheme('dark')}>
            <Moon size={16} /> Dark theme
          </button>
          <button className="btn-secondary"
            onClick={() => setTheme('light')}>
            <Sun size={16} /> Light theme
          </button>
        </div>

        <div className="posture-foot">
          <span>Backend API</span>
          <b>{apiState}</b>
        </div>
      </section>
    )
  }

  function renderHelp() {
    return (
      <section className="panel analyzer">
        <div className="panel-heading">
          <div>
            <h2><CircleHelp size={19} /> Help Center</h2>
            <p>Learn how to use SENTINEL AI.</p>
          </div>
        </div>

        <div className="posture-foot">
          <span>Overview</span>
          <b>View dashboard metrics and sample alerts.</b>
        </div>
        <div className="posture-foot">
          <span>Threat Analysis</span>
          <b>Enter authorized sample flow values and run analysis.</b>
        </div>
        <div className="posture-foot">
          <span>Alerts</span>
          <b>Review illustrative security events and severity.</b>
        </div>
        <div className="posture-foot">
          <span>Network Activity</span>
          <b>View the sample event timeline.</b>
        </div>

        <div className="notice">
          <ShieldCheck size={18} />
          <div>
            <b>Demo disclaimer</b>
            <span>
              This project uses simulated dashboard events and a rule-based
              analyzer. Results are indicators, not proof of an attack.
            </span>
          </div>
        </div>
      </section>
    )
  }

  const pageTitles = {
    Overview: 'Overview',
    'Threat Analysis': 'Threat Analysis',
    Alerts: 'Alerts',
    'Network Activity': 'Network Activity',
    Settings: 'Settings',
    'Help Center': 'Help Center'
  }

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main">
        <header className="topbar">
          <div className="crumb">
            Workspace <span>/</span> <b>{pageTitles[activePage]}</b>
          </div>

          <div className="top-actions">
            <button
              className="theme-toggle"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <div className="system-status">
              <span className="pulse-dot" />
              System operational
            </div>

            <button className="icon-btn" aria-label="Notifications"
              onClick={() => setActivePage('Alerts')}>
              <Bell size={18} /><i />
            </button>

            <div className="top-avatar">SA</div>
          </div>
        </header>

        <div className="content">
          {activePage === 'Overview' && renderOverview()}

          {activePage === 'Threat Analysis' && (
            <>
              <section className="welcome">
                <div>
                  <div className="eyebrow"><span /> SECURITY INTELLIGENCE</div>
                  <h1>Threat <span>Analysis</span></h1>
                  <p>Assess authorized sample network flows for demo anomalies.</p>
                </div>
              </section>
              {renderAnalyzer()}
            </>
          )}

          {activePage === 'Alerts' && (
            <>
              <section className="welcome">
                <div>
                  <div className="eyebrow"><span /> SECURITY MONITORING</div>
                  <h1>Security <span>Alerts</span></h1>
                  <p>Review the sample events requiring visibility.</p>
                </div>
                <button className="btn-secondary" onClick={loadDashboard}>
                  <RefreshCw size={15} /> Refresh
                </button>
              </section>
              {renderAlerts()}
            </>
          )}

          {activePage === 'Network Activity' && renderNetworkActivity()}
          {activePage === 'Settings' && renderSettings()}
          {activePage === 'Help Center' && renderHelp()}

          <footer>
            © 2026 SENTINEL AI
            <span>DETECT. DEFEND. SECURE.</span>
            <span className="footer-live">
              <i /> {apiState}
            </span>
          </footer>
        </div>
      </main>
    </div>
  )
}
