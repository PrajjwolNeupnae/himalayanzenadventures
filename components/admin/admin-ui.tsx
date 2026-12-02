import {
  BadgeCheck,
  Bookmark,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  CirclePlus,
  Copy,
  Download,
  Eye,
  ExternalLink,
  Globe,
  Info,
  Landmark,
  LayoutGrid,
  MapPin,
  Menu,
  Mountain,
  Pencil,
  Plus,
  Search,
  Stethoscope,
  Ticket,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'

export const money = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)

export const shortDate = (value: string) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

const statusTone: Record<string, 'dark' | 'alert' | 'muted'> = {
  Active: 'dark',
  Open: 'dark',
  Confirmed: 'dark',
  'Nearly full': 'alert',
  Waitlist: 'alert',
  'Awaiting payment': 'alert',
  'Pending review': 'alert',
  Draft: 'muted',
  Cancelled: 'muted',
}

const iconMap: Record<string, typeof Info> = {
  account_balance: Landmark,
  add: Plus,
  add_circle: CirclePlus,
  bookmark: Bookmark,
  calendar_month: CalendarDays,
  clinical_notes: Stethoscope,
  close: X,
  content_copy: Copy,
  domain: Globe,
  download: Download,
  edit: Pencil,
  event_available: CalendarCheck,
  expand_more: ChevronDown,
  confirmation_number: Ticket,
  grid_view: LayoutGrid,
  group: Users,
  groups: Users,
  info: Info,
  landscape: Mountain,
  location_on: MapPin,
  menu: Menu,
  open_in_new: ExternalLink,
  preview: Eye,
  search: Search,
  terrain: Mountain,
  trending_up: TrendingUp,
  unfold_less: ChevronsDownUp,
  unfold_more: ChevronsUpDown,
  verified: BadgeCheck,
}

export function Icon({ name, className }: { name: string; className?: string }) {
  const Glyph = iconMap[name] ?? Info
  return (
    <span className={`icon-glyph${className ? ` ${className}` : ''}`} aria-hidden="true">
      <Glyph strokeWidth={1.75} />
    </span>
  )
}

export function StatusPill({ status, label }: { status: string; label?: string }) {
  return <span className={`status-pill status-${statusTone[status] ?? 'muted'}`}>{label ?? status}</span>
}

export function SampleTag() {
  return <span className="sample-tag">Sample</span>
}

export function CapacityBar({ booked, capacity }: { booked: number; capacity: number }) {
  const percentage = capacity > 0 ? Math.min(100, Math.round((booked / capacity) * 100)) : 0
  return (
    <div className="capacity">
      <div
        className="capacity-track"
        role="progressbar"
        aria-label={`${booked} of ${capacity} places booked`}
        aria-valuemin={0}
        aria-valuemax={capacity}
        aria-valuenow={booked}
      >
        <span style={{ width: `${percentage}%` }} />
      </div>
      <span className="capacity-label">{booked}/{capacity}</span>
    </div>
  )
}

type KpiCardProps = {
  label: string
  caption: string
  value: string
  unit?: string
  detail: string
  icon: string
  accent?: boolean
}

export function KpiCard({ label, caption, value, unit, detail, icon, accent }: KpiCardProps) {
  return (
    <article className={`kpi-card${accent ? ' is-accent' : ''}`}>
      <div className="kpi-top">
        <div>
          <p className="kpi-label">{label}</p>
          <p className="kpi-caption">{caption}</p>
        </div>
        <Icon name={icon} className="kpi-icon" />
      </div>
      <p className="kpi-value">
        <strong>{value}</strong>
        {unit && <span>{unit}</span>}
      </p>
      <p className="kpi-detail">{detail}</p>
    </article>
  )
}
