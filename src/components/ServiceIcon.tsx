import {
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  CalendarCheck,
  Cloud,
  Code2,
  Cpu,
  GraduationCap,
  HeartPulse,
  KeyRound,
  Layers,
  Lock,
  Megaphone,
  MessageSquare,
  Share2,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  Users,
  Workflow,
} from 'lucide-react';
import type { IconName } from '../data/siteData';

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
  Bot,
  Workflow,
  Megaphone,
  Share2,
  Code2,
  Smartphone,
  Cloud,
  TrendingUp,
  Layers,
  ShieldCheck,
  ShieldAlert,
  Lock,
  KeyRound,
} as const;

export default function ServiceIcon({
  name,
  size = 22,
}: {
  name: IconName;
  size?: number;
}) {
  const Icon = ICON_MAP[name];
  return <Icon size={size} />;
}

