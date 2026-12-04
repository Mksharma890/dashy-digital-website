import {
  TrendingUp,
  Laptop,
  Search,
  Share2,
  MousePointerClick,
  Megaphone,
  MapPin,
} from 'lucide-react';

const ICON_MAP = {
  TrendingUp,
  Laptop,
  Search,
  Share2,
  MousePointerClick,
  Megaphone,
  MapPin,
};

export default function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const Icon = ICON_MAP[name] || TrendingUp;
  return <Icon className={className} aria-hidden="true" />;
}
