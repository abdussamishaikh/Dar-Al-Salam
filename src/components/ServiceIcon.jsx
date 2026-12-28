import {
  Laptop,
  Smartphone,
  Wrench,
  Cctv,
  HardDrive,
  Fingerprint,
  Video,
  PhoneCall,
  Cable,
  Globe,
  ShieldCheck,
  Printer,
  Wifi,
  Server,
  Network,
} from 'lucide-react';

const ICON_MAP = {
  laptop: Laptop,
  smartphone: Smartphone,
  wrench: Wrench,
  cctv: Cctv,
  'hard-drive': HardDrive,
  fingerprint: Fingerprint,
  video: Video,
  'phone-call': PhoneCall,
  cable: Cable,
  globe: Globe,
  'shield-check': ShieldCheck,
  printer: Printer,
  wifi: Wifi,
  server: Server,
  network: Network,
};

export default function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const IconComponent = ICON_MAP[name] || Server;
  return <IconComponent className={className} aria-hidden="true" />;
}
