import React from 'react';
import { 
  Upload, 
  Filter, 
  Copy, 
  Moon, 
  ArrowUpDown, 
  FileImage, 
  Image as ImageIcon, 
  MoreVertical, 
  Clock, 
  X, 
  Gamepad2, 
  User, 
  Apple, 
  Circle, 
  LayoutDashboard, 
  Volume2, 
  VolumeX 
} from 'lucide-react';

// Icon name type for autocomplete and type safety
export type IconName = 
  | 'upload'
  | 'filter' 
  | 'duplicate'
  | 'moon'
  | 'sort'
  | 'png-file'
  | 'jpg-file'
  | 'three-dots'
  | 'clock'
  | 'close'
  | 'gamepad'
  | 'person'
  | 'apple'
  | 'circle-outline'
  | 'dashboard'
  | 'speaker'
  | 'muted';

// Map icon names to lucide-react components
const iconMap = {
  'upload': Upload,
  'filter': Filter,
  'duplicate': Copy,
  'moon': Moon,
  'sort': ArrowUpDown,
  'png-file': FileImage,
  'jpg-file': ImageIcon,
  'three-dots': MoreVertical,
  'clock': Clock,
  'close': X,
  'gamepad': Gamepad2,
  'person': User,
  'apple': Apple,
  'circle-outline': Circle,
  'dashboard': LayoutDashboard,
  'speaker': Volume2,
  'muted': VolumeX
};

interface IconProps {
  name: IconName;
  color?: string;
  size?: number;
  className?: string;
}

export default function Icon({ name, color = '#CDD0D5', size = 16, className = "" }: IconProps) {
  const IconComponent = iconMap[name];
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return (
    <div 
      className={`relative shrink-0 ${className}`}
      style={{ 
        width: `${size}px`, 
        height: `${size}px` 
      }}
    >
      <IconComponent 
        size={size} 
        color={color}
        strokeWidth={2}
      />
    </div>
  );
}

// Export utility function to get all available icon names
export function getAvailableIcons(): IconName[] {
  return Object.keys(iconMap) as IconName[];
}

// Export function to get icon info
export function getIconInfo(name: IconName) {
  return {
    size: 16,
    color: '#CDD0D5'
  };
}
