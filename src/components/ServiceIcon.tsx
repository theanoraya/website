import {
  BarChart3,
  Briefcase,
  Building2,
  CalendarCheck,
  Cpu,
  GraduationCap,
  HeartPulse,
  MessageSquare,
  ShoppingBag,
  Users,
} from 'lucide-react';
import type { ServiceItem } from '../data/siteData';

const ICON_MAP = {
  Building2,
  Users,
  ShoppingBag,
  GraduationCap,
  HeartPulse,
  MessageSquare,
  CalendarCheck,
  Briefcase,
  BarChart3,
  Cpu,
} as const;

export default function ServiceIcon({
  name,
  size = 22,
}: {
  name: ServiceItem['iconName'];
  size?: number;
}) {
  const Icon = ICON_MAP[name];
  return <Icon size={size} />;
}

