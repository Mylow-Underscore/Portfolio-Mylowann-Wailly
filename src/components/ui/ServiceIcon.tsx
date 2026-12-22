import {
  Cpu,
  Gauge,
  Globe,
  HardDrive,
  LayoutDashboard,
  LifeBuoy,
  MailCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

const SERVICE_ICONS: Record<number, LucideIcon> = {
  1: Globe,
  2: LayoutDashboard,
  3: Gauge,
  4: Cpu,
  5: Wrench,
  6: HardDrive,
  7: MailCheck,
  8: LifeBuoy,
}

interface ServiceIconProps {
  id: number
  className?: string
}

export function ServiceIcon({ id, className }: ServiceIconProps) {
  const Icon = SERVICE_ICONS[id] ?? Wrench
  return <Icon className={className} aria-hidden="true" />
}
