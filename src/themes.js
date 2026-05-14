/**
 * themes.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Change ONE word in Layout.jsx to switch the entire shell's appearance.
 *
 * Available themes:
 *   'forest'    – teal/green (default)
 *   'midnight'  – dark sidebar, indigo accents
 *   'slate'     – cool blue-gray professional
 *   'rose'      – warm pink/crimson
 *   'amber'     – orange/gold energetic
 *   'ocean'     – deep navy + cyan
 *   'chalk'     – pure black & white minimal
 *   'violet'    – purple modern
 */

export const themes = {
  // ── 1. Forest (original green) ──────────────────────────────────────────
  forest: {
    brand:         'text-[#008A75]',
    brandLabel:    'text-gray-400',
    sidebar:       'bg-gray-50  ',
    sidebarDivider:'border-gray-100',
    navLabel:      'text-gray-400',
    navDefault:    'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
    navActive:     'bg-[#E6F7F5] text-[#008A75]',
    userAvatar:    'bg-[#E6F7F5] text-[#008A75]',
    logout:        'text-red-500 hover:bg-red-50',
    topbar:        'bg-white border-b border-gray-200',
    topbarText:    'text-gray-500',
    indicator:     'bg-emerald-400',
    main:          'bg-white',
  },

  // ── 2. Midnight (dark sidebar) ───────────────────────────────────────────
  midnight: {
    brand:         'text-white',
    brandLabel:    'text-gray-500',
    sidebar:       'bg-zinc-900',
    sidebarDivider:'border-zinc-700/60',
    navLabel:      'text-zinc-500',
    navDefault:    'text-zinc-400 hover:bg-zinc-800 hover:text-white',
    navActive:     'bg-zinc-600/20 text-white',
    userAvatar:    'bg-zinc-500/20 text-white',
    logout:        'text-red-400 hover:bg-red-500/10',
    topbar:        'bg-white border-b border-zinc-200',
    topbarText:    'text-zinc-500',
    indicator:     'bg-white',
    main:          'bg-white',
  },

  // ── 3. Slate (cool blue-gray) ────────────────────────────────────────────
  slate: {
    brand:         'text-slate-100',
    brandLabel:    'text-slate-400',
    sidebar:       'bg-slate-800',
    sidebarDivider:'border-slate-700',
    navLabel:      'text-slate-500',
    navDefault:    'text-slate-300 hover:bg-slate-700 hover:text-white',
    navActive:     'bg-sky-500/20 text-sky-400',
    userAvatar:    'bg-sky-500/20 text-sky-400',
    logout:        'text-red-400 hover:bg-red-500/10',
    topbar:        'bg-white border-b border-slate-200',
    topbarText:    'text-slate-500',
    indicator:     'bg-sky-400',
    main:          'bg-white',
  },

  // ── 4. Rose (warm crimson) ───────────────────────────────────────────────
  rose: {
    brand:         'text-rose-500',
    brandLabel:    'text-gray-400',
    sidebar:       'bg-white ',
    sidebarDivider:'border-rose-100',
    navLabel:      'text-rose-300',
    navDefault:    'text-gray-500 hover:bg-rose-50 hover:text-rose-700',
    navActive:     'bg-rose-50 text-rose-600',
    userAvatar:    'bg-rose-100 text-rose-500',
    logout:        'text-rose-400 hover:bg-rose-50',
    topbar:        'bg-white border-b border-rose-100',
    topbarText:    'text-gray-500',
    indicator:     'bg-rose-400',
    main:          'bg-white',
  },

  // ── 5. Amber (warm orange/gold) ──────────────────────────────────────────
  amber: {
    brand:         'text-amber-600',
    brandLabel:    'text-gray-400',
    sidebar:       'bg-amber-950',
    sidebarDivider:'border-amber-900',
    navLabel:      'text-amber-700',
    navDefault:    'text-amber-200/80 hover:bg-amber-900 hover:text-amber-100',
    navActive:     'bg-amber-500/20 text-amber-400',
    userAvatar:    'bg-amber-500/20 text-amber-400',
    logout:        'text-red-400 hover:bg-red-500/10',
    topbar:        'bg-white border-b border-amber-100',
    topbarText:    'text-gray-500',
    indicator:     'bg-amber-400',
    main:          'bg-white',
  },

  // ── 6. Ocean (deep navy + cyan) ──────────────────────────────────────────
  ocean: {
    brand:         'text-cyan-400',
    brandLabel:    'text-blue-400/60',
    sidebar:       'bg-blue-950',
    sidebarDivider:'border-blue-900',
    navLabel:      'text-blue-600',
    navDefault:    'text-blue-200/70 hover:bg-blue-900 hover:text-cyan-300',
    navActive:     'bg-cyan-400/10 text-cyan-400',
    userAvatar:    'bg-cyan-400/10 text-cyan-400',
    logout:        'text-red-400 hover:bg-red-500/10',
    topbar:        'bg-white border-b border-blue-100',
    topbarText:    'text-gray-500',
    indicator:     'bg-cyan-400',
    main:          'bg-white',
  },

  // ── 7. Chalk (black & white) ─────────────────────────────────────────────
  chalk: {
    brand:         'text-black',
    brandLabel:    'text-gray-400',
    sidebar:       'bg-white ',
    sidebarDivider:'border-gray-100',
    navLabel:      'text-gray-300',
    navDefault:    'text-gray-500 hover:bg-gray-100 hover:text-black',
    navActive:     'bg-black text-white',
    userAvatar:    'bg-gray-100 text-black',
    logout:        'text-gray-400 hover:bg-gray-100 hover:text-red-500',
    topbar:        'bg-white border-b border-gray-200',
    topbarText:    'text-gray-400',
    indicator:     'bg-black',
    main:          'bg-white',
  },

  // ── 8. Violet (purple modern) ────────────────────────────────────────────
  violet: {
    brand:         'text-violet-600',
    brandLabel:    'text-gray-400',
    sidebar:       'bg-violet-950',
    sidebarDivider:'border-violet-900',
    navLabel:      'text-violet-600',
    navDefault:    'text-violet-200/70 hover:bg-violet-900 hover:text-violet-100',
    navActive:     'bg-violet-400/20 text-violet-300',
    userAvatar:    'bg-violet-400/20 text-violet-300',
    logout:        'text-red-400 hover:bg-red-500/10',
    topbar:        'bg-white border-b border-violet-100',
    topbarText:    'text-gray-500',
    indicator:     'bg-violet-400',
    main:          'bg-white',
  },
};

/** @typedef {keyof typeof themes} ThemeName */