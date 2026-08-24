import { FormEvent, useEffect, useState } from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Crown,
  Dumbbell,
  Flame,
  Footprints,
  Gauge,
  Link2,
  ListFilter,
  LockKeyhole,
  Menu,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Route,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react'

type RunType = 'Z2' | 'Z4' | 'Strength'
type Page = 'Overview' | 'Progress' | 'Leaderboard' | 'Activity'

type TrainingActivity = {
  id: number
  athlete: string
  initials: string
  type: RunType
  title: string
  distance: number
  duration: number
  when: string
  source: 'Garmin' | 'Strava' | 'Manual'
  color: 'green' | 'violet' | 'orange'
}

const initialActivities: TrainingActivity[] = [
  { id: 1, athlete: 'Jamie', initials: 'JA', type: 'Z2', title: 'Easy morning miles', distance: 6.4, duration: 41, when: 'Today · 7:12 AM', source: 'Garmin', color: 'green' },
  { id: 2, athlete: 'Noah', initials: 'NO', type: 'Strength', title: 'Lower body + core', distance: 0, duration: 38, when: 'Yesterday · 6:40 PM', source: 'Manual', color: 'orange' },
  { id: 3, athlete: 'Priya', initials: 'PR', type: 'Z4', title: '5 × 3 min threshold', distance: 5.8, duration: 34, when: 'Yesterday · 6:18 AM', source: 'Strava', color: 'violet' },
  { id: 4, athlete: 'Noah', initials: 'NO', type: 'Z2', title: 'Riverside recovery', distance: 4.9, duration: 33, when: 'Sat · 8:02 AM', source: 'Garmin', color: 'green' },
  { id: 5, athlete: 'Jamie', initials: 'JA', type: 'Strength', title: 'Single-leg stability', distance: 0, duration: 31, when: 'Fri · 5:55 PM', source: 'Manual', color: 'orange' },
]

const weeklyActual = [12.4, 14.8, 16.2, 17.6, 20.1]
const weeklyPlan = [12, 14, 16, 18, 20, 22, 24, 25, 22, 26, 24, 19, 12]

const leaderboard = [
  { name: 'Jamie A.', initials: 'JA', distance: 46.8, sessions: 14, consistency: 92, delta: 8, color: 'lime' },
  { name: 'Priya R.', initials: 'PR', distance: 43.2, sessions: 13, consistency: 88, delta: 12, color: 'violet' },
  { name: 'Noah K.', initials: 'NO', distance: 39.5, sessions: 12, consistency: 81, delta: -3, color: 'orange' },
  { name: 'Leo M.', initials: 'LM', distance: 31.4, sessions: 10, consistency: 76, delta: 5, color: 'blue' },
]

const navItems: { label: Page; icon: typeof Activity }[] = [
  { label: 'Overview', icon: Activity },
  { label: 'Progress', icon: Gauge },
  { label: 'Leaderboard', icon: Trophy },
  { label: 'Activity', icon: Footprints },
]

function App() {
  const [page, setPage] = useState<Page>('Overview')
  const [isMember, setIsMember] = useState(() => localStorage.getItem('stride-member') === 'true')
  const [activities, setActivities] = useState<TrainingActivity[]>(() => {
    const saved = localStorage.getItem('stride-activities')
    return saved ? JSON.parse(saved) : initialActivities
  })
  const [logOpen, setLogOpen] = useState(false)
  const [accessOpen, setAccessOpen] = useState(false)
  const [syncOpen, setSyncOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem('stride-activities', JSON.stringify(activities))
  }, [activities])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setToast('Public leaderboard link copied')
    } catch {
      setToast('Share link ready in the address bar')
    }
  }

  const requestLog = () => {
    if (isMember) setLogOpen(true)
    else setAccessOpen(true)
  }

  const unlock = (code: string) => {
    if (code.trim().toUpperCase() !== 'RUN13') return false
    localStorage.setItem('stride-member', 'true')
    setIsMember(true)
    setAccessOpen(false)
    setToast('Welcome to the training crew')
    return true
  }

  const logActivity = (activity: Omit<TrainingActivity, 'id' | 'when' | 'initials' | 'color'>) => {
    const color = activity.type === 'Z2' ? 'green' : activity.type === 'Z4' ? 'violet' : 'orange'
    setActivities(current => [{
      ...activity,
      id: Date.now(),
      initials: 'YO',
      when: 'Just now',
      color,
    }, ...current])
    setLogOpen(false)
    setToast('Activity added to the club')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="mobile-menu icon-button" onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation">
          <Menu size={20} />
        </button>
        <button className="brand" onClick={() => setPage('Overview')} aria-label="Go to overview">
          <span className="brand-mark"><Footprints size={19} strokeWidth={2.5} /></span>
          <span>STRIDE<span>/13</span></span>
        </button>
        <div className="topbar-center">
          <span className="live-dot" />
          <span>Public club view</span>
          <span className="topbar-separator">·</span>
          <span>4 athletes</span>
        </div>
        <div className="topbar-actions">
          <button className="secondary-button share-label" onClick={share}><Share2 size={16} /> Share</button>
          <button className={isMember ? 'member-avatar' : 'dark-button'} onClick={() => isMember ? setPage('Activity') : setAccessOpen(true)}>
            {isMember ? 'YO' : <><LockKeyhole size={15} /> Member access</>}
          </button>
        </div>
      </header>

      <div className="page-grid">
        <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
          <nav className="primary-nav" aria-label="Main navigation">
            <p className="eyebrow nav-label">Club dashboard</p>
            {navItems.map(({ label, icon: Icon }) => (
              <button key={label} className={page === label ? 'nav-item active' : 'nav-item'} onClick={() => { setPage(label); setMenuOpen(false) }}>
                <Icon size={18} />
                <span>{label}</span>
                {label === 'Leaderboard' && <span className="nav-count">4</span>}
              </button>
            ))}
          </nav>

          <div className="sidebar-spacer" />

          <div className="race-card">
            <div className="race-card-icon"><FlagIcon /></div>
            <p className="eyebrow">Race day</p>
            <h3>Dhaka 5K</h3>
            <p>November 22, 2026</p>
            <div className="mini-progress"><span /></div>
            <div className="race-progress-label"><span>Week 5 of 13</span><strong>38%</strong></div>
          </div>

          <button className="sync-button" onClick={() => setSyncOpen(true)}>
            <span className="sync-icon"><RefreshCw size={16} /></span>
            <span><strong>Device sync</strong><small>2 services connected</small></span>
            <ArrowRight size={16} />
          </button>
        </aside>

        <main className="main-content">
          {page === 'Overview' && <Overview activities={activities} onLog={requestLog} onNavigate={setPage} />}
          {page === 'Progress' && <ProgressPage />}
          {page === 'Leaderboard' && <LeaderboardPage />}
          {page === 'Activity' && <ActivityPage activities={activities} onLog={requestLog} isMember={isMember} />}
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map(({ label, icon: Icon }) => (
          <button key={label} className={page === label ? 'active' : ''} onClick={() => setPage(label)}>
            <Icon size={19} /><span>{label === 'Leaderboard' ? 'Leaders' : label}</span>
          </button>
        ))}
      </nav>

      {accessOpen && <AccessModal onClose={() => setAccessOpen(false)} onUnlock={unlock} />}
      {logOpen && <LogModal onClose={() => setLogOpen(false)} onSubmit={logActivity} />}
      {syncOpen && <SyncModal onClose={() => setSyncOpen(false)} onToast={setToast} />}
      {toast && <div className="toast"><Check size={17} /> {toast}</div>}
    </div>
  )
}

function Overview({ activities, onLog, onNavigate }: { activities: TrainingActivity[]; onLog: () => void; onNavigate: (page: Page) => void }) {
  return (
    <>
      <section className="hero-row">
        <div>
          <div className="eyebrow with-line">13-week training block</div>
          <h1>Five weeks down.<br /><em>Keep moving.</em></h1>
          <p className="hero-copy">One shared finish line. Every easy mile, hard effort, and strength session gets us closer.</p>
        </div>
        <button className="log-button" onClick={onLog}><Plus size={18} /> Log activity</button>
      </section>

      <section className="stats-grid">
        <MetricCard icon={<Route size={19} />} label="Club distance" value="160.9" unit="km" change="12.4%" positive caption="vs last week" accent="green" />
        <MetricCard icon={<Clock3 size={19} />} label="Time on feet" value="17:42" unit="hrs" change="1h 28m" positive caption="this week" accent="blue" />
        <MetricCard icon={<Flame size={19} />} label="Team streak" value="9" unit="days" change="Best: 12" caption="Keep it alive" accent="orange" />
        <MetricCard icon={<Target size={19} />} label="Plan complete" value="87" unit="%" change="+6%" positive caption="on schedule" accent="violet" />
      </section>

      <section className="content-grid">
        <div className="panel training-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Training load</p>
              <h2>Weekly distance</h2>
            </div>
            <div className="chart-legend"><span><i className="legend-actual" /> Actual</span><span><i className="legend-plan" /> Plan</span></div>
          </div>
          <DistanceChart compact />
          <div className="chart-insight">
            <span className="insight-icon"><Sparkles size={16} /></span>
            <p><strong>Right on target.</strong> The club is 0.1 km above plan this week. Next week steps up by 10%.</p>
          </div>
        </div>

        <div className="panel zone-panel">
          <div className="panel-header">
            <div><p className="eyebrow">Run balance</p><h2>Time in zones</h2></div>
            <button className="icon-button"><MoreHorizontal size={19} /></button>
          </div>
          <div className="zone-content">
            <div className="zone-donut" aria-label="73 percent easy zone 2, 27 percent hard zone 4">
              <div><strong>73%</strong><span>in Z2</span></div>
            </div>
            <div className="zone-list">
              <div><span className="zone-dot z2" /><p><strong>Zone 2</strong><small>Easy aerobic</small></p><b>9h 42m</b></div>
              <div><span className="zone-dot z4" /><p><strong>Zone 4</strong><small>Threshold</small></p><b>3h 35m</b></div>
              <div><span className="zone-dot strength" /><p><strong>Strength</strong><small>8 sessions</small></p><b>4h 25m</b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="content-grid lower-grid">
        <div className="panel leaderboard-panel">
          <div className="panel-header">
            <div><p className="eyebrow">Friendly competition</p><h2>Leaderboard</h2></div>
            <button className="text-button" onClick={() => onNavigate('Leaderboard')}>Full standings <ArrowRight size={15} /></button>
          </div>
          <LeaderboardTable compact />
        </div>
        <div className="panel feed-panel">
          <div className="panel-header">
            <div><p className="eyebrow">The crew</p><h2>Latest activity</h2></div>
            <button className="icon-button"><ListFilter size={18} /></button>
          </div>
          <ActivityList activities={activities.slice(0, 3)} />
          <button className="feed-link" onClick={() => onNavigate('Activity')}>See all club activity <ArrowRight size={15} /></button>
        </div>
      </section>
    </>
  )
}

function MetricCard({ icon, label, value, unit, change, caption, positive, accent }: { icon: React.ReactNode; label: string; value: string; unit: string; change: string; caption: string; positive?: boolean; accent: string }) {
  return (
    <div className={`metric-card ${accent}`}>
      <div className="metric-top"><span className="metric-icon">{icon}</span><span className="metric-label">{label}</span></div>
      <div className="metric-value"><strong>{value}</strong><span>{unit}</span></div>
      <div className="metric-caption">
        <span className={positive ? 'positive-change' : ''}>{positive && <ArrowUpRight size={13} />}{change}</span>
        <small>{caption}</small>
      </div>
    </div>
  )
}

function DistanceChart({ compact = false }: { compact?: boolean }) {
  const width = 700
  const height = compact ? 230 : 330
  const left = 44
  const right = 18
  const top = 24
  const bottom = 35
  const max = 30
  const innerW = width - left - right
  const innerH = height - top - bottom
  const x = (index: number) => left + (innerW / 12) * index
  const y = (value: number) => top + innerH - (value / max) * innerH
  const points = (values: number[]) => values.map((value, index) => `${x(index)},${y(value)}`).join(' ')
  const actualArea = `${left},${top + innerH} ${points(weeklyActual)} ${x(weeklyActual.length - 1)},${top + innerH}`

  return (
    <div className="distance-chart">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Actual weekly kilometres compared with the 13-week training plan">
        {[0, 10, 20, 30].map(value => <g key={value}><line x1={left} x2={width - right} y1={y(value)} y2={y(value)} className="grid-line" /><text x="4" y={y(value) + 4} className="axis-label">{value}k</text></g>)}
        <polygon points={actualArea} className="actual-area" />
        <polyline points={points(weeklyPlan)} className="plan-line" />
        <polyline points={points(weeklyActual)} className="actual-line" />
        {weeklyActual.map((value, index) => <circle key={index} cx={x(index)} cy={y(value)} r={index === weeklyActual.length - 1 ? 5 : 3.5} className={index === weeklyActual.length - 1 ? 'actual-dot current' : 'actual-dot'} />)}
        {weeklyPlan.map((_, index) => <text key={index} x={x(index)} y={height - 8} textAnchor="middle" className={index === 4 ? 'axis-label active' : 'axis-label'}>W{index + 1}</text>)}
        <g transform={`translate(${x(4) - 37} ${y(weeklyActual[4]) - 42})`}>
          <rect width="74" height="28" rx="7" className="chart-tooltip" />
          <text x="37" y="18" textAnchor="middle" className="tooltip-text">20.1 km</text>
        </g>
      </svg>
    </div>
  )
}

function LeaderboardTable({ compact = false }: { compact?: boolean }) {
  const rows = compact ? leaderboard.slice(0, 3) : leaderboard
  return (
    <div className="leaderboard-table">
      <div className="leaderboard-head"><span>Rank / athlete</span><span>Distance</span><span>Sessions</span><span>Consistency</span></div>
      {rows.map((person, index) => (
        <div className="leaderboard-row" key={person.name}>
          <div className="athlete-cell">
            <span className={`rank ${index === 0 ? 'winner' : ''}`}>{index === 0 ? <Crown size={15} /> : `0${index + 1}`}</span>
            <span className={`avatar ${person.color}`}>{person.initials}</span>
            <div><strong>{person.name}</strong><small>{index === 0 ? 'Leading this week' : `${(person.distance / 5).toFixed(1)} km this week`}</small></div>
          </div>
          <strong className="table-distance">{person.distance.toFixed(1)} <small>km</small></strong>
          <span className="table-sessions">{person.sessions}</span>
          <div className="consistency-cell"><div className="consistency-track"><i style={{ width: `${person.consistency}%` }} /></div><strong>{person.consistency}%</strong><span className={person.delta >= 0 ? 'trend-up' : 'trend-down'}>{person.delta >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{Math.abs(person.delta)}%</span></div>
        </div>
      ))}
    </div>
  )
}

function ActivityList({ activities }: { activities: TrainingActivity[] }) {
  return (
    <div className="activity-list">
      {activities.map(item => (
        <div className="activity-item" key={item.id}>
          <span className={`activity-avatar ${item.color}`}>{item.initials}</span>
          <div className="activity-copy">
            <div><strong>{item.athlete}</strong><span className={`type-tag ${item.type.toLowerCase()}`}>{item.type}</span></div>
            <p>{item.title}</p>
            <small>{item.when} · {item.source}</small>
          </div>
          <div className="activity-stat"><strong>{item.distance ? item.distance.toFixed(1) : item.duration}</strong><span>{item.distance ? 'km' : 'min'}</span></div>
        </div>
      ))}
    </div>
  )
}

function ProgressPage() {
  return (
    <section className="subpage">
      <div className="subpage-title">
        <div><p className="eyebrow with-line">The road to race day</p><h1>Progress, <em>week by week.</em></h1><p>See how the crew is building volume without losing the balance.</p></div>
        <button className="secondary-button"><CalendarDays size={16} /> Aug 24 – Nov 22</button>
      </div>
      <div className="progress-summary">
        <div><span>Block progress</span><strong>05 <small>/ 13 weeks</small></strong></div>
        <div><span>Distance complete</span><strong>160.9 <small>/ 293 km</small></strong></div>
        <div><span>Sessions complete</span><strong>49 <small>/ 116</small></strong></div>
        <div><span>Race countdown</span><strong>89 <small>days</small></strong></div>
      </div>
      <div className="panel progress-chart-panel">
        <div className="panel-header"><div><p className="eyebrow">Club volume</p><h2>13-week build</h2></div><div className="chart-legend"><span><i className="legend-actual" /> Actual</span><span><i className="legend-plan" /> Plan</span></div></div>
        <DistanceChart />
      </div>
      <div className="week-grid">
        {weeklyPlan.map((planned, index) => {
          const state = index < 5 ? 'complete' : index === 5 ? 'next' : 'future'
          return <div className={`week-card ${state}`} key={index}><span>Week {index + 1}</span><strong>{planned} km</strong><small>{state === 'complete' ? <><Check size={12} /> Complete</> : state === 'next' ? 'Up next' : 'Planned'}</small></div>
        })}
      </div>
    </section>
  )
}

function LeaderboardPage() {
  return (
    <section className="subpage">
      <div className="subpage-title">
        <div><p className="eyebrow with-line">Healthy competition</p><h1>Club <em>standings.</em></h1><p>Every session counts. Consistency breaks ties.</p></div>
        <div className="period-select">This training block <ChevronDown size={15} /></div>
      </div>
      <div className="podium">
        <div className="podium-person second"><span className="podium-rank">2</span><div className="podium-avatar violet">PR</div><h3>Priya</h3><strong>43.2 km</strong><span>88% consistent</span></div>
        <div className="podium-person first"><div className="crown"><Crown size={18} /></div><span className="podium-rank">1</span><div className="podium-avatar lime">JA</div><h3>Jamie</h3><strong>46.8 km</strong><span>92% consistent</span></div>
        <div className="podium-person third"><span className="podium-rank">3</span><div className="podium-avatar orange">NO</div><h3>Noah</h3><strong>39.5 km</strong><span>81% consistent</span></div>
      </div>
      <div className="panel full-leaderboard"><div className="panel-header"><div><p className="eyebrow">Overall</p><h2>All athletes</h2></div><span className="updated"><RefreshCw size={13} /> Updated 2 min ago</span></div><LeaderboardTable /></div>
      <div className="scoring-note"><ShieldCheck size={18} /><div><strong>How standings work</strong><p>Distance ranks the table. If two athletes tie, the higher completion rate against their weekly plan wins.</p></div></div>
    </section>
  )
}

function ActivityPage({ activities, onLog, isMember }: { activities: TrainingActivity[]; onLog: () => void; isMember: boolean }) {
  const [filter, setFilter] = useState<'All' | RunType>('All')
  const visible = filter === 'All' ? activities : activities.filter(item => item.type === filter)
  return (
    <section className="subpage">
      <div className="subpage-title">
        <div><p className="eyebrow with-line">Every effort, together</p><h1>Club <em>activity.</em></h1><p>Synced runs and logged strength sessions from the whole crew.</p></div>
        <button className="log-button" onClick={onLog}>{isMember ? <Plus size={18} /> : <LockKeyhole size={16} />} {isMember ? 'Log activity' : 'Join to log'}</button>
      </div>
      <div className="activity-toolbar">
        <div className="filter-tabs">{(['All', 'Z2', 'Z4', 'Strength'] as const).map(item => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <span>{visible.length} activities</span>
      </div>
      <div className="activity-page-list">
        {visible.map(item => (
          <article className="activity-card" key={item.id}>
            <div className={`activity-card-icon ${item.color}`}>{item.type === 'Strength' ? <Dumbbell size={22} /> : <Footprints size={22} />}</div>
            <div className="activity-card-main">
              <div><span className={`activity-avatar small ${item.color}`}>{item.initials}</span><strong>{item.athlete}</strong><span className={`type-tag ${item.type.toLowerCase()}`}>{item.type}</span></div>
              <h3>{item.title}</h3><p>{item.when} · Synced from {item.source}</p>
            </div>
            <div className="activity-card-metrics">
              {item.distance > 0 && <div><strong>{item.distance.toFixed(1)}</strong><span>kilometres</span></div>}
              <div><strong>{item.duration}</strong><span>minutes</span></div>
              {item.distance > 0 && <div><strong>{Math.floor(item.duration / item.distance)}:{String(Math.round(((item.duration / item.distance) % 1) * 60)).padStart(2, '0')}</strong><span>avg / km</span></div>}
            </div>
            <button className="icon-button"><MoreHorizontal size={19} /></button>
          </article>
        ))}
      </div>
    </section>
  )
}

function ModalFrame({ children, onClose, eyebrow, title }: { children: React.ReactNode; onClose: () => void; eyebrow: string; title: string }) {
  return (
    <div className="modal-backdrop" onMouseDown={event => { if (event.currentTarget === event.target) onClose() }}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-head"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><button className="icon-button" onClick={onClose}><X size={19} /></button></div>
        {children}
      </div>
    </div>
  )
}

function AccessModal({ onClose, onUnlock }: { onClose: () => void; onUnlock: (code: string) => boolean }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  const submit = (event: FormEvent) => { event.preventDefault(); if (!onUnlock(code)) setError(true) }
  return (
    <ModalFrame onClose={onClose} eyebrow="Invite-only club" title="Member access">
      <div className="access-illustration"><div><Users size={28} /></div><span><Link2 size={16} /></span><div><Footprints size={28} /></div></div>
      <p className="modal-copy">Anyone can follow the standings. Only invited athletes can sync devices or add training.</p>
      <form onSubmit={submit}>
        <label className="field-label" htmlFor="invite-code">Invite code</label>
        <input id="invite-code" className={error ? 'text-input error' : 'text-input'} value={code} onChange={event => { setCode(event.target.value); setError(false) }} placeholder="Enter your code" autoFocus />
        {error && <p className="field-error">That code doesn’t match this club.</p>}
        <button className="modal-primary" type="submit">Join the crew <ArrowRight size={17} /></button>
      </form>
      <p className="demo-hint">Demo invite code: <button onClick={() => setCode('RUN13')}>RUN13</button></p>
    </ModalFrame>
  )
}

function LogModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (activity: Omit<TrainingActivity, 'id' | 'when' | 'initials' | 'color'>) => void }) {
  const [type, setType] = useState<RunType>('Z2')
  const [title, setTitle] = useState('')
  const [distance, setDistance] = useState('5.0')
  const [duration, setDuration] = useState('35')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit({ athlete: 'You', type, title: title || (type === 'Strength' ? 'Strength session' : `${type} training run`), distance: type === 'Strength' ? 0 : Number(distance), duration: Number(duration), source: 'Manual' })
  }
  return (
    <ModalFrame onClose={onClose} eyebrow="Add to the club" title="Log activity">
      <form onSubmit={submit} className="log-form">
        <label className="field-label">Session type</label>
        <div className="type-picker">
          <button type="button" className={type === 'Z2' ? 'active z2' : ''} onClick={() => setType('Z2')}><span><Footprints size={18} /></span><strong>Zone 2</strong><small>Easy aerobic</small></button>
          <button type="button" className={type === 'Z4' ? 'active z4' : ''} onClick={() => setType('Z4')}><span><Zap size={18} /></span><strong>Zone 4</strong><small>Threshold</small></button>
          <button type="button" className={type === 'Strength' ? 'active strength' : ''} onClick={() => setType('Strength')}><span><Dumbbell size={18} /></span><strong>Strength</strong><small>Gym / home</small></button>
        </div>
        <label className="field-label" htmlFor="activity-title">Activity name</label>
        <input id="activity-title" className="text-input" value={title} onChange={event => setTitle(event.target.value)} placeholder={type === 'Strength' ? 'e.g. Lower body + core' : 'e.g. Easy morning miles'} />
        <div className={type === 'Strength' ? 'field-grid single' : 'field-grid'}>
          {type !== 'Strength' && <label><span>Distance (km)</span><input className="text-input" type="number" min="0.1" step="0.1" value={distance} onChange={event => setDistance(event.target.value)} required /></label>}
          <label><span>Duration (min)</span><input className="text-input" type="number" min="1" value={duration} onChange={event => setDuration(event.target.value)} required /></label>
        </div>
        <button className="modal-primary" type="submit">Save activity <Check size={17} /></button>
      </form>
    </ModalFrame>
  )
}

function SyncModal({ onClose, onToast }: { onClose: () => void; onToast: (message: string) => void }) {
  const [connected, setConnected] = useState(['Strava', 'Garmin'])
  const services = [
    { name: 'Strava', mark: 'S', color: 'strava', copy: 'Runs, pace & heart rate' },
    { name: 'Garmin', mark: 'G', color: 'garmin', copy: 'Activities & training load' },
    { name: 'Apple Health', mark: '♥', color: 'apple', copy: 'Workouts from iPhone' },
  ]
  const toggle = (name: string) => {
    setConnected(current => current.includes(name) ? current.filter(item => item !== name) : [...current, name])
    onToast(connected.includes(name) ? `${name} disconnected` : `${name} connected for demo`)
  }
  return (
    <ModalFrame onClose={onClose} eyebrow="Automatic tracking" title="Connected services">
      <p className="modal-copy left">Bring in distance, duration, pace, and heart-rate zones automatically after every run.</p>
      <div className="service-list">
        {services.map(service => <div className="service-row" key={service.name}><span className={`service-mark ${service.color}`}>{service.mark}</span><div><strong>{service.name}</strong><small>{service.copy}</small></div><button className={connected.includes(service.name) ? 'connected' : ''} onClick={() => toggle(service.name)}>{connected.includes(service.name) ? <><Check size={13} /> Connected</> : 'Connect'}</button></div>)}
      </div>
      <div className="sync-note"><RefreshCw size={16} /><span><strong>Last synced 2 minutes ago</strong><small>New activities are checked every 15 minutes.</small></span></div>
    </ModalFrame>
  )
}

function FlagIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 21V4"/><path d="M5 5c5-3 8 3 14 0v9c-6 3-9-3-14 0"/></svg>
}

export default App
