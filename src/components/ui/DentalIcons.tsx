import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...props,
});

export function ToothIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5.5c-1.5-1.2-3-1.7-4.3-1.2C6 4.9 5 6.6 5 9c0 2 .4 3.5.9 5.4.4 1.6.6 3.4 1.4 4.6.5.8 1.6.8 2-.1.5-1.2.6-3 1.2-3 .6 0 .7 1.8 1.2 3 .4.9 1.5.9 2 .1.8-1.2 1-3 1.4-4.6.5-1.9.9-3.4.9-5.4 0-2.4-1-4.1-2.7-4.7C15 3.8 13.5 4.3 12 5.5Z" />
    </svg>
  );
}

export function RootIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 4c-2 0-3.5 1.2-3.5 3 0 1 .3 1.8.6 3l-.6 7c-.1 1 1 1.4 1.4.4l1-3c.2-.6.9-.6 1.1 0l1 3c.4 1 1.5.6 1.4-.4l-.6-7c.3-1.2.6-2 .6-3 0-1.8-1.5-3-3-3Z" />
      <path d="M9 7h6" />
    </svg>
  );
}

export function BracesIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 9h16M4 15h16" />
      <rect x="7" y="7" width="3" height="4" rx="1" />
      <rect x="14" y="7" width="3" height="4" rx="1" />
      <rect x="7" y="13" width="3" height="4" rx="1" />
      <rect x="14" y="13" width="3" height="4" rx="1" />
    </svg>
  );
}

export function SurgeryIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14 4l6 6-9 9-3 1 1-3 9-9" />
      <path d="M4 20l4-4" />
      <circle cx="6" cy="6" r="2" />
    </svg>
  );
}

export function GumIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 14c0-4 3.5-7 8-7s8 3 8 7" />
      <path d="M4 14c2 1 4 1.5 4 3.5M20 14c-2 1-4 1.5-4 3.5M9 8v4M15 8v4M12 7v5" />
    </svg>
  );
}

export function ChildIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="7" r="3" />
      <path d="M7 21v-4a5 5 0 0 1 10 0v4" />
      <path d="M9.5 6.5h.01M14.5 6.5h.01M10 9c.7.6 1.3.6 2 0" />
    </svg>
  );
}

export function CrownIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 16l-1-8 5 4 4-7 4 7 5-4-1 8H4Z" />
      <path d="M4 16v2h16v-2" />
    </svg>
  );
}

export function MedicineIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M9 3h6v4l3 3v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9l3-3V3Z" />
      <path d="M9 13h6M12 10v6" />
    </svg>
  );
}

export function PathologyIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="10" cy="10" r="6" />
      <path d="M14.5 14.5L20 20" />
      <path d="M10 7v6M7 10h6" />
    </svg>
  );
}

export function XrayIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 8c0 2 6 2 6 0M9 16c0-2 6-2 6 0M12 8v8" />
    </svg>
  );
}

export function AnesthesiaIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 17l9-9 4 4-9 9H3v-4Z" />
      <path d="M14 6l4 4 3-3-4-4-3 3Z" />
      <path d="M8 12l4 4" />
    </svg>
  );
}

export function CommunityIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="8" cy="8" r="2.5" />
      <circle cx="16" cy="8" r="2.5" />
      <path d="M3 20v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2M13 20v-2a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v2" />
    </svg>
  );
}

export function ForensicIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5c-2 0-3 1.5-3 3 0 .8.3 1.5.5 2.5l-.5 6c0 .8.9 1 1.2.3l.8-2.3c.2-.5.8-.5 1 0l.8 2.3c.3.7 1.2.5 1.2-.3l-.5-6c.2-1 .5-1.7.5-2.5 0-1.5-1-3-3-3Z" />
      <circle cx="17" cy="6" r="3" />
      <path d="M19 8l2 2" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15l-1.8-4.2L5.5 9l4.7-1.3L12 3Z" />
      <path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
    </svg>
  );
}

export function ImplantIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3c-2 0-3.5 1.3-3.5 3 0 1 .4 1.8.7 2.8" />
      <path d="M15.5 8.8c.3-1 .7-1.8.7-2.8 0-1.7-1.5-3-3.2-3" />
      <path d="M10 11h4M9.5 14h5M10 17h4M11 20h2" />
    </svg>
  );
}

export function LaserIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </svg>
  );
}

export function SleepIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 14a8 8 0 1 1-9.8-9.8 6 6 0 0 0 9.8 9.8Z" />
      <path d="M15 4h4l-4 4h4" />
    </svg>
  );
}

export const iconMap: Record<string, (props: IconProps) => JSX.Element> = {
  tooth: ToothIcon,
  root: RootIcon,
  braces: BracesIcon,
  surgery: SurgeryIcon,
  gum: GumIcon,
  child: ChildIcon,
  crown: CrownIcon,
  medicine: MedicineIcon,
  pathology: PathologyIcon,
  xray: XrayIcon,
  anesthesia: AnesthesiaIcon,
  community: CommunityIcon,
  forensic: ForensicIcon,
  sparkle: SparkleIcon,
  implant: ImplantIcon,
  laser: LaserIcon,
  sleep: SleepIcon,
};

export function ServiceIcon({ name, ...props }: { name: string } & IconProps) {
  const Cmp = iconMap[name] || ToothIcon;
  return <Cmp {...props} />;
}
