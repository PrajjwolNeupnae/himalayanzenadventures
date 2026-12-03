import { Icon } from './admin-ui'
import type { AdminView } from '@/lib/admin-demo-data'

const navItems: { id: AdminView; label: string; icon: string }[] = [
  { id: 'overview', label: 'Dashboard Overview', icon: 'grid_view' },
  { id: 'packages', label: 'Expeditions & Packages', icon: 'landscape' },
  { id: 'departures', label: 'Departure & Rosters', icon: 'event_available' },
  { id: 'bookings', label: 'Bookings', icon: 'confirmation_number' },
  { id: 'guests', label: 'Guests', icon: 'group' },
]

type AdminSidebarProps = {
  view: AdminView
  open: boolean
  bookingCount: number
  onNavigate: (view: AdminView) => void
}

export function AdminSidebar({ view, open, bookingCount, onNavigate }: AdminSidebarProps) {
  return (
    <aside className={`admin-sidebar${open ? ' is-open' : ''}`} aria-label="Admin sidebar">
      <div>
        <a href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">HZ</span>
          <span>
            <strong>Himalayan Zen</strong>
            <small>Expedition operations</small>
          </span>
        </a>
        <div className="division">
          <span>Division</span>
          <span>KTM // Retail ops</span>
        </div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {navItems.map((item) => {
            const active = view === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item${active ? ' is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
              >
                <Icon name={item.icon} />
                <span className="nav-label">{item.label}</span>
                {item.id === 'bookings' && <span className="nav-count">{bookingCount}</span>}
              </button>
            )
          })}
        </nav>
      </div>
      <div className="sidebar-foot">
        <div className="feed-row">
          <span>Sys feed</span>
          <span>Sample data only</span>
        </div>
        <a href="/" className="public-link">
          <Icon name="open_in_new" />
          View public website
        </a>
        <div className="operator">
          <span className="avatar" aria-hidden="true">HZ</span>
          <span>
            <strong>Demo operator</strong>
            <small>Sample workspace</small>
          </span>
        </div>
      </div>
    </aside>
  )
}
