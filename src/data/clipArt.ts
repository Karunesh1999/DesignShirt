export type ClipArtGroup = 'School' | 'Church' | 'Business' | 'Event' | 'Reunion';

export interface ClipArtItem {
  id: string;
  label: string;
  group: ClipArtGroup;
  src: string;
}

function svgUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CLIP_ART_GROUPS: ClipArtGroup[] = [
  'School',
  'Church',
  'Business',
  'Event',
  'Reunion',
];

export const CLIP_ART_ITEMS: ClipArtItem[] = [
  {
    id: 'school-crest',
    label: 'Varsity Crest',
    group: 'School',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M20 15 H100 V62 C100 90 60 108 60 108 C60 108 20 90 20 62 Z" fill="#142B45" stroke="#E96B2C" stroke-width="6"/><text x="60" y="66" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="#FFFFFF">2026</text></svg>'),
  },
  {
    id: 'school-cap',
    label: 'Grad Cap',
    group: 'School',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><polygon points="60,22 108,45 60,68 12,45" fill="#142B45"/><path d="M32 56 V80 C32 90 88 90 88 80 V56" fill="#263D55"/><line x1="98" y1="50" x2="98" y2="84" stroke="#E96B2C" stroke-width="4"/></svg>'),
  },
  {
    id: 'church-cross',
    label: 'Grace Cross',
    group: 'Church',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect x="50" y="14" width="20" height="92" rx="4" fill="#E96B2C"/><rect x="26" y="36" width="68" height="20" rx="4" fill="#E96B2C"/></svg>'),
  },
  {
    id: 'church-dove',
    label: 'Peace Dove',
    group: 'Church',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M24 72 C32 45 58 34 84 42 C72 52 72 64 94 74 C76 86 48 88 24 72 Z" fill="#142B45"/><circle cx="76" cy="48" r="3" fill="#FFFFFF"/></svg>'),
  },
  {
    id: 'biz-badge',
    label: 'Crew Badge',
    group: 'Business',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="#142B45" stroke="#E96B2C" stroke-width="6"/><text x="60" y="65" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#FFFFFF">CREW</text></svg>'),
  },
  {
    id: 'biz-bolt',
    label: 'Power Bolt',
    group: 'Business',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><polygon points="68,12 28,66 56,66 48,108 92,52 64,52" fill="#E96B2C"/></svg>'),
  },
  {
    id: 'event-star',
    label: 'Event Star',
    group: 'Event',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><polygon points="60,12 73,44 108,46 80,68 90,102 60,82 30,102 40,68 12,46 47,44" fill="#E96B2C"/></svg>'),
  },
  {
    id: 'event-music',
    label: 'Live Music',
    group: 'Event',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M44 86 V30 L92 20 V76" fill="none" stroke="#142B45" stroke-width="8" stroke-linecap="round"/><circle cx="34" cy="88" r="12" fill="#E96B2C"/><circle cx="82" cy="78" r="12" fill="#E96B2C"/></svg>'),
  },
  {
    id: 'reunion-tree',
    label: 'Family Tree',
    group: 'Reunion',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="44" r="30" fill="#23865A"/><rect x="52" y="68" width="16" height="36" rx="4" fill="#142B45"/></svg>'),
  },
  {
    id: 'reunion-heart',
    label: 'Family Heart',
    group: 'Reunion',
    src: svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="M60 100 C60 100 18 72 18 42 C18 26 32 18 44 18 C52 18 58 24 60 30 C62 24 68 18 76 18 C88 18 102 26 102 42 C102 72 60 100 60 100 Z" fill="#D94343"/></svg>'),
  },
];
