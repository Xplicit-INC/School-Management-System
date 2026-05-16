# Skolaris — Brand Identity Prompt
**Add this to your project as `BRAND.md` or paste it at the top of any AI prompt session before building UI.**

---

## 🏷️ BRAND NAME

**Skolaris** — pronounced *"sko-LAR-iss"*

- Never written as: "skolaris", "SKOLARIS", "SkolAris", or "Skol Aris"
- Always written as: **Skolaris** (capital S, lowercase the rest)
- Domain: `skolaris.ng`
- Tagline (primary): **"Every school. One platform."**

---

## 🎯 BRAND POSITIONING

Skolaris is a **premium, institutional-grade School Management SaaS** built for Nigerian schools and the broader African education market. It is not a startup tool — it is the platform a Federal Government school, a private secondary school in Lagos, and a group of 40 mission schools in Kano can all trust equally.

**Brand personality:**
- **Authoritative** — like a university crest or a ministry letterhead
- **Warm** — like a teacher who knows every student's name
- **Modern** — like Flutterwave or Paystack, but for education
- **Trustworthy** — the kind of software a school board would present to parents on Open Day

**Brand is NOT:**
- Playful or childlike (this is not a student-facing toy)
- Cold or purely corporate (parents and teachers must feel welcome)
- Trendy or experimental (schools need to trust it will be there in 10 years)

---

## 🎨 COLOR SYSTEM

Copy these exact values into your project's CSS variables, Tailwind config, or design tokens:

```css
:root {
  /* ── Primary ── */
  --sk-blue:          #1B4FD8;   /* Skolaris Blue — authority, primary actions */
  --sk-blue-light:    #3B70F2;   /* Hover states, active links */
  --sk-blue-pale:     #E8EFFD;   /* Light backgrounds, selected rows */

  /* ── Accent ── */
  --sk-amber:         #F59E0B;   /* Amber Gold — warmth, highlights, the "aris" */
  --sk-amber-light:   #FCD34D;   /* Amber on dark backgrounds */
  --sk-amber-pale:    #FEF3C7;   /* Amber tint backgrounds */

  /* ── Success / Growth ── */
  --sk-green:         #10B981;   /* Paid, present, passing grades */
  --sk-green-pale:    #D1FAE5;   /* Success backgrounds */

  /* ── Danger ── */
  --sk-red:           #EF4444;   /* Absent, overdue, failed */
  --sk-red-pale:      #FEE2E2;   /* Danger backgrounds */

  /* ── Neutral ── */
  --sk-navy:          #0C1A3A;   /* Dark base — sidebar, headers, hero */
  --sk-navy-mid:      #1E2E52;   /* Dark cards, dark mode surfaces */
  --sk-slate:         #64748B;   /* Muted text, subtitles */
  --sk-cloud:         #F0F4FF;   /* Page background (light mode) */
  --sk-white:         #FFFFFF;   /* Cards, modals */
  --sk-border:        rgba(27, 79, 216, 0.12); /* Default border */

  /* ── Semantic aliases ── */
  --color-primary:    var(--sk-blue);
  --color-accent:     var(--sk-amber);
  --color-success:    var(--sk-green);
  --color-danger:     var(--sk-red);
  --color-surface:    var(--sk-cloud);
  --color-dark:       var(--sk-navy);
}
```

**Tailwind config (if using Tailwind CSS):**
```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        sk: {
          blue:        '#1B4FD8',
          'blue-light': '#3B70F2',
          'blue-pale':  '#E8EFFD',
          amber:       '#F59E0B',
          'amber-light':'#FCD34D',
          'amber-pale': '#FEF3C7',
          green:       '#10B981',
          'green-pale': '#D1FAE5',
          red:         '#EF4444',
          'red-pale':   '#FEE2E2',
          navy:        '#0C1A3A',
          'navy-mid':  '#1E2E52',
          slate:       '#64748B',
          cloud:       '#F0F4FF',
        }
      }
    }
  }
}
```

---

## ✍️ TYPOGRAPHY

### Font Stack
```css
/* Load from Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --font-display: 'DM Serif Display', Georgia, serif;
  --font-body:    'Plus Jakarta Sans', system-ui, sans-serif;
  --font-mono:    'JetBrains Mono', 'Courier New', monospace;
}
```

### Usage Rules

| Role | Font | Size | Weight | Used for |
|------|------|------|--------|----------|
| Hero headline | DM Serif Display | 48–72px | 400 | Landing page, login page H1 |
| Page title | DM Serif Display | 28–36px | 400 | Dashboard headers, module titles |
| Section heading | Plus Jakarta Sans | 20–24px | 600 | Card titles, section labels |
| Body text | Plus Jakarta Sans | 14–16px | 400 | Paragraphs, descriptions |
| UI labels | Plus Jakarta Sans | 12–14px | 500 | Buttons, nav items, form labels |
| Data / IDs | JetBrains Mono | 11–13px | 400–500 | Student IDs, amounts, codes |
| Micro labels | Plus Jakarta Sans | 10–11px | 500 | Tags, status badges, timestamps |

### The "aris" Rule
Whenever the wordmark **Skolaris** appears in a UI heading or display context, the suffix **"aris"** must be rendered in `--sk-amber` (`#F59E0B`). This is the brand's single most recognizable typographic detail.

```html
<!-- Correct wordmark rendering -->
<h1 class="font-display">
  Skol<span style="color: #F59E0B;">aris</span>
</h1>
```

---

## 🔷 LOGO MARK

### Description
The Skolaris logo is a **shield containing an open book**. The shield communicates institutional protection and trust. The book represents learning. A vertical amber spine bisects the two book pages and doubles as a subtle "S" motif.

### SVG Source (use this exact code — do not redraw)

```svg
<!-- Full logo mark — use at 40px+ -->
<svg width="48" height="48" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Shield glow -->
  <path d="M36 10 L58 22 L58 46 Q58 58 36 64 Q14 58 14 46 L14 22 Z"
        fill="rgba(59,112,242,0.2)" stroke="rgba(59,112,242,0.4)" stroke-width="0.5"/>
  <!-- Shield body -->
  <path d="M36 16 L54 26 L54 45 Q54 54 36 59 Q18 54 18 45 L18 26 Z"
        fill="#1B4FD8"/>
  <!-- Book left page -->
  <path d="M36 26 L26 29 L26 48 Q30 46 36 46 Z"
        fill="rgba(255,255,255,0.92)"/>
  <!-- Book right page -->
  <path d="M36 26 L46 29 L46 48 Q42 46 36 46 Z"
        fill="rgba(255,255,255,0.70)"/>
  <!-- Amber spine -->
  <rect x="35" y="26" width="2" height="20" fill="#F59E0B"/>
  <!-- Star cap -->
  <circle cx="36" cy="21" r="3" fill="#F59E0B"/>
</svg>
```

### Logo Variants

| Variant | When to use |
|---------|-------------|
| **Icon + Wordmark** (horizontal) | Primary — navbars, headers, login page |
| **Icon only** | App icons, favicon, mobile tab bar, loading spinner |
| **Wordmark only** | Email footers, printed documents, narrow spaces |
| **Stacked** (icon above wordmark) | Marketing posters, onboarding screens |

### Favicon (16px — use initials approach)
At 16px, use a solid `#1B4FD8` rounded square with a white "S" in DM Serif Display or the simplified shield.

---

## 📐 SPACING & SHAPE

```css
:root {
  /* Border radius */
  --radius-sm:   6px;   /* Badges, chips, small tags */
  --radius-md:   10px;  /* Buttons, inputs, small cards */
  --radius-lg:   14px;  /* Cards, panels, modals */
  --radius-xl:   20px;  /* Hero sections, large containers */
  --radius-full: 9999px; /* Pills, avatars */

  /* Shadows */
  --shadow-card: 0 1px 3px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-hover: 0 4px 16px rgba(27, 79, 216, 0.16);
  --shadow-modal: 0 20px 60px rgba(15, 23, 42, 0.2);

  /* Spacing scale */
  --space-xs:  4px;
  --space-sm:  8px;
  --space-md:  16px;
  --space-lg:  24px;
  --space-xl:  40px;
  --space-2xl: 64px;
}
```

---

## ✨ ANIMATION TOKENS

```css
:root {
  /* Durations */
  --duration-fast:   120ms;
  --duration-base:   200ms;
  --duration-slow:   350ms;
  --duration-enter:  500ms;

  /* Easings */
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);   /* Entrances */
  --ease-in:     cubic-bezier(0.4, 0, 1, 1);       /* Exits */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* Bouncy pops */
  --ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94); /* General */
}

/* Standard hover lift — apply to all interactive cards */
.sk-card {
  transition: transform var(--duration-base) var(--ease-out),
              box-shadow var(--duration-base) var(--ease-out);
}
.sk-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

/* Page enter — apply to every route/page on mount */
@keyframes sk-page-enter {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
.sk-page { animation: sk-page-enter var(--duration-enter) var(--ease-out); }

/* Modal pop */
@keyframes sk-modal-in {
  from { opacity: 0; transform: scale(0.95); }
  to   { opacity: 1; transform: scale(1); }
}

/* Skeleton shimmer */
@keyframes sk-shimmer {
  from { background-position: -200% 0; }
  to   { background-position: 200% 0; }
}
.sk-skeleton {
  background: linear-gradient(90deg, #E8EFFD 25%, #F0F4FF 50%, #E8EFFD 75%);
  background-size: 200% 100%;
  animation: sk-shimmer 1.4s ease infinite;
  border-radius: var(--radius-sm);
}

/* Counter count-up (use with JS) */
@keyframes sk-count-up {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Error shake */
@keyframes sk-shake {
  0%, 100% { transform: translateX(0); }
  20%      { transform: translateX(-6px); }
  40%      { transform: translateX(6px); }
  60%      { transform: translateX(-4px); }
  80%      { transform: translateX(4px); }
}
.sk-error { animation: sk-shake 0.4s var(--ease-out); }
```

---

## 🧩 COMPONENT DESIGN TOKENS

### Buttons
```css
/* Primary button */
.btn-primary {
  background: var(--sk-blue);
  color: white;
  border-radius: var(--radius-md);
  padding: 10px 20px;
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  border: none;
  transition: background var(--duration-fast), transform var(--duration-fast);
}
.btn-primary:hover  { background: var(--sk-blue-light); }
.btn-primary:active { transform: scale(0.98); }

/* Accent button (key CTAs like "Enroll Student", "Pay Now") */
.btn-accent {
  background: var(--sk-amber);
  color: #7C2D12;   /* dark brown on amber — never black */
  font-weight: 700;
}
.btn-accent:hover { background: #D97706; }

/* Ghost button */
.btn-ghost {
  background: transparent;
  color: var(--sk-blue);
  border: 1.5px solid var(--sk-blue);
}
.btn-ghost:hover { background: var(--sk-blue-pale); }
```

### Status Badges
```css
/* Attendance */
.badge-present  { background: var(--sk-green-pale); color: #065F46; }
.badge-absent   { background: var(--sk-red-pale);   color: #991B1B; }
.badge-late     { background: var(--sk-amber-pale);  color: #92400E; }
.badge-excused  { background: var(--sk-blue-pale);   color: #1E3A8A; }

/* Payment */
.badge-paid     { background: var(--sk-green-pale); color: #065F46; }
.badge-pending  { background: var(--sk-amber-pale);  color: #92400E; }
.badge-overdue  { background: var(--sk-red-pale);   color: #991B1B; }

/* Grade color coding (for gradebook cells) */
.grade-a { background: #D1FAE5; color: #064E3B; }  /* 70–100% */
.grade-b { background: #FEF3C7; color: #78350F; }  /* 60–69%  */
.grade-c { background: #FEE2E2; color: #7F1D1D; }  /* Below 50% */
.grade-empty { background: #F1F5F9; color: #94A3B8; }  /* Not submitted */
```

### Sidebar
```css
.sk-sidebar {
  background: var(--sk-navy);
  width: 240px;        /* expanded */
  /* collapsed: */ /* width: 68px; */
  transition: width var(--duration-slow) var(--ease-out);
  padding: 20px 0;
}

.sk-nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  color: rgba(255,255,255,0.55);
  border-radius: var(--radius-md);
  margin: 2px 8px;
  font-size: 14px;
  font-weight: 500;
  transition: all var(--duration-fast);
}
.sk-nav-item:hover    { background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.9); }
.sk-nav-item.active   { background: rgba(59,112,242,0.25); color: #ffffff; }
.sk-nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  width: 3px;
  height: 24px;
  background: var(--sk-amber);
  border-radius: 0 3px 3px 0;
}
```

---

## 🔤 BRAND VOICE COPY GUIDELINES

### Tone
- **Formal but human** — write like a trusted school administrator, not a bank or a startup
- **Nigerian English** — "enrolment" not "enrollment", "programme" not "program", "₦" not "$"
- **Active voice** — "Amara submitted her assignment" not "Assignment was submitted by Amara"
- **Concise** — labels and buttons use the fewest words possible

### UI Copy Patterns
| Context | Write | Not |
|---------|-------|-----|
| Empty states | "No students enrolled yet. Add your first student →" | "No data found" |
| Success toast | "Student record saved successfully." | "Done!" |
| Error message | "Unable to save changes. Please check your connection." | "Error 500" |
| Delete confirm | "This will permanently remove Amara Obi's record. This cannot be undone." | "Are you sure?" |
| Loading state | "Loading student records…" | "Loading…" |
| Fee due | "₦12,000 outstanding" | "Payment pending" |
| Grade locked | "Report card published. Contact Admin to request changes." | "Locked" |

### Taglines by Context
| Where | Tagline |
|-------|---------|
| Hero / Landing page | "Every school. One platform." |
| Government / B2B pitch | "Built for Nigeria. Ready for the world." |
| Parent-facing | "Where scholars are made." |
| Onboarding flow | "From enrolment to graduation." |
| Impact / CSR | "Run your school. Change a life." |
| Footer | "Skolaris · skolaris.ng · © 2026" |

---

## 🌙 DARK MODE

Dark mode uses deep navy surfaces — NOT pure black. Text is warm white, not cold white.

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-page:    #080F1F;   /* Deepest background */
    --color-bg-surface: #0C1A3A;   /* Cards, sidebar */
    --color-bg-raised:  #1E2E52;   /* Elevated cards, hover */
    --color-text-1:     #F1F5F9;   /* Primary text */
    --color-text-2:     #94A3B8;   /* Secondary text */
    --color-text-3:     #475569;   /* Tertiary / disabled */
    --color-border:     rgba(255,255,255,0.06);
    --sk-blue:          #3B70F2;   /* Slightly brighter in dark */
    --sk-amber:         #FCD34D;   /* Warmer amber in dark */
  }
}
```

---

## ❌ BRAND VIOLATIONS — NEVER DO THESE

1. **Never use purple** anywhere in the Skolaris UI — it is not in the palette
2. **Never use gradients on the logo mark** — the shield is flat `#1B4FD8`
3. **Never render "skolaris" in lowercase** in UI text — always capital S
4. **Never use Inter, Roboto, or Arial** — the font stack is DM Serif Display + Plus Jakarta Sans only
5. **Never use generic blue (#2563EB or #3B82F6)** — use Skolaris Blue `#1B4FD8` exactly
6. **Never place the logo on a busy photograph** without a dark overlay
7. **Never use the amber color for destructive actions** — amber is warmth/accent, red is danger
8. **Never mix currency symbols** — always use ₦ (Naira), never $, £, or €
9. **Never abbreviate the brand** to "SK", "Skol", or "SLR" in any UI
10. **Never use rounded corners on sidebar nav items beyond 10px** — keep them subtle

---

## 📦 QUICK COPY-PASTE SNIPPET LIBRARY

### Wordmark (React)
```jsx
export const SkolarisBrand = ({ size = 'md' }) => {
  const sizes = { sm: 'text-xl', md: 'text-3xl', lg: 'text-5xl' };
  return (
    <span className={`font-display ${sizes[size]} text-sk-navy dark:text-white`}>
      Skol<span className="text-sk-amber">aris</span>
    </span>
  );
};
```

### Logo + Wordmark (React)
```jsx
export const SkolarisMark = () => (
  <div className="flex items-center gap-2.5">
    <svg width="32" height="32" viewBox="0 0 72 72" fill="none">
      <path d="M36 16 L54 26 L54 45 Q54 54 36 59 Q18 54 18 45 L18 26 Z" fill="#1B4FD8"/>
      <path d="M36 26 L26 29 L26 48 Q30 46 36 46 Z" fill="rgba(255,255,255,0.92)"/>
      <path d="M36 26 L46 29 L46 48 Q42 46 36 46 Z" fill="rgba(255,255,255,0.70)"/>
      <rect x="35" y="26" width="2" height="20" fill="#F59E0B"/>
      <circle cx="36" cy="21" r="3" fill="#F59E0B"/>
    </svg>
    <span className="font-display text-2xl text-sk-navy dark:text-white">
      Skol<span className="text-sk-amber">aris</span>
    </span>
  </div>
);
```

### Status Badge (React)
```jsx
const badgeMap = {
  paid:     'bg-green-100 text-green-800',
  pending:  'bg-amber-100 text-amber-800',
  overdue:  'bg-red-100 text-red-800',
  present:  'bg-green-100 text-green-800',
  absent:   'bg-red-100 text-red-800',
  late:     'bg-amber-100 text-amber-800',
  excused:  'bg-blue-100 text-blue-800',
};

export const Badge = ({ status }) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeMap[status]}`}>
    {status.charAt(0).toUpperCase() + status.slice(1)}
  </span>
);
```

### KPI Stat Card (React)
```jsx
export const StatCard = ({ icon, label, value, trend, trendUp }) => (
  <div className="bg-white dark:bg-sk-navy-mid rounded-xl border border-sk-border p-5 hover:-translate-y-0.5 transition-all duration-200 hover:shadow-lg">
    <div className="flex items-center justify-between mb-3">
      <div className="w-10 h-10 rounded-lg bg-sk-blue-pale flex items-center justify-content-center text-sk-blue">
        {icon}
      </div>
      <span className={`text-xs font-medium flex items-center gap-1 ${trendUp ? 'text-sk-green' : 'text-sk-red'}`}>
        {trendUp ? '↑' : '↓'} {trend}
      </span>
    </div>
    <div className="font-display text-3xl text-sk-navy dark:text-white">{value}</div>
    <div className="text-xs text-sk-slate mt-1">{label}</div>
  </div>
);
```

---

## 📁 RECOMMENDED FILE STRUCTURE FOR BRAND ASSETS

```
/src
  /brand
    colors.ts          ← all color tokens as JS constants
    fonts.ts           ← font stack constants
    animations.ts      ← animation duration/easing constants
    components/
      SkolarisMark.tsx  ← logo mark SVG component
      Badge.tsx         ← status badge component
      StatCard.tsx      ← KPI stat card component
  /styles
    brand.css          ← all CSS custom properties from this doc
    animations.css     ← all @keyframes from this doc
```

---

*This document is the single source of truth for Skolaris brand identity.*
*Version 1.0 — Project Owner: Audu Joyce — skolaris.ng*
