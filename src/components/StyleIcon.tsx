import {
  Compass,
  Gauge,
  HeartHandshake,
  ShieldAlert,
  Sprout,
  Users,
} from 'lucide-react';
import {LeadershipStyleId} from '../types/leadership';

interface StyleIconProps {
  styleId: LeadershipStyleId;
  className?: string;
}

export function StyleIcon({styleId, className = 'w-5 h-5'}: StyleIconProps) {
  switch (styleId) {
    case 'coercive':
      return <ShieldAlert className={className} aria-hidden="true" />;
    case 'authoritative':
      return <Compass className={className} aria-hidden="true" />;
    case 'affiliative':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'democratic':
      return <Users className={className} aria-hidden="true" />;
    case 'pacesetting':
      return <Gauge className={className} aria-hidden="true" />;
    case 'coaching':
      return <Sprout className={className} aria-hidden="true" />;
  }
}
