import React from 'react';
import {
  Wind,
  Gauge,
  Settings,
  Zap,
  Cpu,
  Droplet,
  Activity,
  Wrench,
  BatteryCharging,
  Server,
  Disc,
  Phone,
  MessageSquare,
  Clock,
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  MapPin,
  Menu,
  X,
  Calendar,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ArrowLeft,
  Mail,
  Compass,
  HelpCircle,
  Briefcase,
  Star,
  Check,
  Building
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Wind,
  Gauge,
  Settings,
  Zap,
  Cpu,
  Droplet,
  Activity,
  Wrench,
  BatteryCharging,
  Server,
  Disc,
  Phone,
  MessageSquare,
  Clock,
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  MapPin,
  Menu,
  X,
  Calendar,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ArrowLeft,
  Mail,
  Compass,
  HelpCircle,
  Briefcase,
  Star,
  Check,
  Building
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className, size }: LucideIconProps) {
  const IconComponent = iconMap[name];
  if (!IconComponent) {
    // Return a default fallback wrench icon if not found
    return <Wrench className={className} size={size} />;
  }
  return <IconComponent className={className} size={size} />;
}
export { iconMap };
