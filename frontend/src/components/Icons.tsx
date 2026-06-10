import type { SVGProps } from 'react';

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
};

export const IconHome = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 11l9 -8 9 8" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></svg>
);
export const IconCompass = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M16 8l-2 6 -6 2 2 -6Z" /></svg>
);
export const IconCalendar = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18" /><path d="M8 3v4" /><path d="M16 3v4" /></svg>
);
export const IconStar = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 3l2.5 6 6.5 .5 -5 4.5 1.5 6.5 -5.5 -3.5 -5.5 3.5 1.5 -6.5 -5 -4.5 6.5 -.5Z" /></svg>
);
export const IconUser = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0 -4 4 -7 8 -7s8 3 8 7" /></svg>
);
export const IconSearch = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.5 -4.5" /></svg>
);
export const IconLocation = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 22s7 -7 7 -12a7 7 0 0 0 -14 0c0 5 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const IconClock = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const IconShield = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 3l8 3v6c0 5 -4 8 -8 9 -4 -1 -8 -4 -8 -9V6Z" /><path d="M9 12l2 2 4 -4" /></svg>
);
export const IconCheck = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 12l5 5 11 -11" /></svg>
);
export const IconCheckCircle = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5 -6" /></svg>
);
export const IconArrow = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M5 12h14" /><path d="M13 6l6 6 -6 6" /></svg>
);
export const IconMenu = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>
);
export const IconClose = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>
);
export const IconHeart = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 21s-7 -4.5 -7 -11a4.5 4.5 0 0 1 8 -3 4.5 4.5 0 0 1 8 3c0 6.5 -7 11 -7 11Z" /></svg>
);
export const IconPhone = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M5 4h4l2 5 -2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1 -2 2A16 16 0 0 1 3 6a2 2 0 0 1 2 -2Z" /></svg>
);
export const IconVideo = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect x="3" y="6" width="14" height="12" rx="2" /><path d="M17 10l4 -2v8l-4 -2Z" /></svg>
);
export const IconMessage = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M21 12a8 8 0 0 1 -12 7L4 21l1.5 -4A8 8 0 1 1 21 12Z" /></svg>
);
export const IconFlame = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 22c4 0 7 -3 7 -7 0 -3 -3 -5 -4 -8 -1 3 -3 4 -5 5 -2 1 -3 3 -3 5 0 3 2 5 5 5Z" /><path d="M12 18a2 2 0 0 0 2 -2c0 -1 -1 -2 -2 -3 -1 1 -2 2 -2 3a2 2 0 0 0 2 2Z" /></svg>
);
export const IconLeaf = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 20c0 -10 7 -16 16 -16 0 9 -6 16 -16 16Z" /><path d="M4 20l8 -8" /></svg>
);
export const IconDiya = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 3c-1 2-3 3-3 5 0 1 1 2 3 2s3 -1 3 -2c0 -2 -2 -3 -3 -5Z" /><path d="M5 14c0 3 3 6 7 6s7 -3 7 -6c0 -2 -2 -3 -7 -3s-7 1 -7 3Z" /><path d="M12 20v1" /></svg>
);
export const IconSparkle = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 3l1.5 4.5 4.5 1.5 -4.5 1.5 -1.5 4.5 -1.5 -4.5 -4.5 -1.5 4.5 -1.5Z" /><path d="M19 14l.7 2 2 .7 -2 .7 -.7 2 -.7 -2 -2 -.7 2 -.7Z" /></svg>
);
export const IconBuilding = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 21V7l8 -4 8 4v14" /><path d="M9 21v-6h6v6" /><path d="M9 11h.01" /><path d="M15 11h.01" /></svg>
);
export const IconChevron = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M9 6l6 6 -6 6" /></svg>
);
export const IconFilter = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 5h16l-6 8v6l-4 -2v-4Z" /></svg>
);
export const IconBell = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4Z" /><path d="M10 21a2 2 0 0 0 4 0" /></svg>
);
export const IconDashboard = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="5" rx="1" /><rect x="13" y="10" width="8" height="11" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /></svg>
);
export const IconCheckBadge = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 3l2 2 3 0 1 3 2 2 -2 2 -1 3 -3 0 -2 2 -2 -2 -3 0 -1 -3 -2 -2 2 -2 1 -3 3 0Z" /><path d="M9 12l2 2 4 -4" /></svg>
);
export const IconOm = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 4c-3 0-5 2-5 5s2 5 5 5 5-2 5-5" /><path d="M9 14c-1 2-3 3-5 3" /><path d="M14 14c1 3 4 5 7 5" /><circle cx="18" cy="6" r="1.2" /></svg>
);
export const IconTrash = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 7h16" /><path d="M9 7V4h6v3" /><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" /></svg>
);
export const IconEdit = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M5 19l2 -6 11 -11 4 4 -11 11Z" /><path d="M14 6l4 4" /></svg>
);
export const IconPlus = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 5v14" /><path d="M5 12h14" /></svg>
);
export const IconLogout = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M10 17l-5-5 5-5" /><path d="M5 12h12" /><path d="M14 4h5v16h-5" /></svg>
);
