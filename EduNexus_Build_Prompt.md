# EduNexus — Master Build Prompt
**Use this prompt when generating the EduNexus School Management System UI**

---

## 🎯 PROJECT CONTEXT

You are building **EduNexus** — a premium, full-featured School Management System (SaaS) for educational institutions in Africa and globally. It is the "Single Source of Truth" for a school's academic, administrative, and financial operations. The platform serves four distinct roles: **Admin, Teacher, Student, and Parent** — each with their own dashboard and permissions.

The product owner is **Audu Joyce**. Target delivery is **Q4 2026**. The tech stack is **React.js + Tailwind CSS** on the frontend, with **Node.js/Express** backend and **PostgreSQL** database. For this build, focus on delivering a **pixel-perfect, production-grade frontend** with full interactivity and stunning animations.

---

## 🖼️ VISUAL REFERENCES — WHAT MODERN SCHOOL PLATFORMS LOOK LIKE

Study and draw inspiration from the following UI patterns used by leading EdTech platforms (Google Classroom, Schoology, PowerSchool, Canvas LMS, Edsby, Chalk). The EduNexus UI must feel like a **premium evolution** of these — not a clone.

### 📊 Dashboard Layout Pattern
Modern school dashboards universally use a **4-card KPI strip at the top** followed by a **2-column or 3-column widget grid**:
```
┌──────────┬──────────┬──────────┬──────────┐
│ Students │ Teachers │ Fee Coll.│ Attend.  │  ← animated stat cards
│  1,240   │    48    │ ₦2.3M   │  94.2%   │
└──────────┴──────────┴──────────┴──────────┘
┌──────────────────────┬───────────────────┐
│  Enrollment Chart    │  Activity Feed    │
│  (line/area chart)   │  (live updates)   │
├──────────────────────┼───────────────────┤
│  Recent Students     │  Upcoming Exams   │
│  (avatar table)      │  (mini calendar)  │
└──────────────────────┴───────────────────┘
```

### 🎨 Card Visual Style (Reference: SchoolHub, Schola Figma kits)
Every stat/KPI card must include:
- A **colored icon badge** (rounded square, 40×40px) in the card's top-left
- The **metric value** in a large bold display font (36–48px)
- A **trend indicator**: green arrow ↑ or red arrow ↓ with percentage vs last term
- A **subtle sparkline** (mini 7-day trend line) at the card's bottom
- Hover: card lifts with deeper shadow + border glow in the card's accent color

Example card structure:
```
┌─────────────────────────────┐
│ 🎓  Total Students          │
│                             │
│    1,240                    │
│    ↑ 12% from last term     │
│  ___/‾‾\_/‾‾‾‾‾‾           │  ← sparkline
└─────────────────────────────┘
```

### 📋 Gradebook Visual Style (Reference: Google Classroom, Canvas)
- Frozen first column (student names) — scrollable grade columns to the right
- Color-coded score cells: 
  - 🟢 Green `#10B981` → A (70–100%)
  - 🟡 Amber `#F59E0B` → B (60–69%)
  - 🔴 Red `#EF4444` → F (below 50%)
  - ⚪ Gray → not yet submitted
- Hovering a cell reveals a small popover: "Exam 1 • 42/50 • Submitted Oct 3"
- Column headers show the weight badge: "EXAM (60%)", "ASSIGN (30%)"
- Bottom row: auto-calculated class average per column, bolded

### 📅 Attendance Visual Style (Reference: iGradePlus, Teachmint)
- Student roster as a **card grid** (not just a plain table) on mobile
- Each student card: avatar circle with initials + name + attendance chip row
- Attendance chip states:
  ```
  [P] Present  → solid green pill
  [A] Absent   → solid red pill  
  [L] Late     → amber pill with clock icon
  [E] Excused  → blue pill with checkmark
  ```
- At-risk students (3+ absences) get a **pulsing red dot** on their avatar and a warning banner: "⚠️ SMS sent to parent"
- Monthly view option: calendar heatmap (GitHub contribution graph style) per student — darker green = more present

### 💬 Mailbox Visual Style (Reference: Schoology messages, Edsby)
- Three-panel layout: **Folder list | Thread list | Message detail**
- Unread messages: bold sender name + blue dot indicator
- Role badge on every sender avatar: "T" (Teacher), "P" (Parent), "A" (Admin) — colored pill
- Compose button: floating action button (FAB) bottom-right with ✏️ icon — expands into modal
- Message thread bubbles (chat-style within a thread), not email-style quoting

### 💳 Payment / Finance Visual Style (Reference: Flutterwave dashboard, Paystack merchant portal)
- Payment status uses **pill badges** with icons:
  - ✅ Paid → green
  - ⏳ Pending → amber with spinner
  - ❌ Overdue → red with exclamation
- Fee collection progress bar per category: filled bar showing collected vs target (e.g. "₦1.8M of ₦2.4M")
- Transaction table columns: Date | Student | Fee Type | Amount | Method | Status | Receipt
- Receipt download triggers a **PDF preview modal** (not a direct download) — styled like a real receipt with school logo, watermark, and QR code

### 📱 Mobile / App Visual Style (Reference: Stellar School App UI Kit)
- Bottom tab bar with 5 icons: Home | Grades | Attendance | Messages | Profile
- Cards use full-width layout with generous padding (24px horizontal)
- Timetable shown as a **horizontal scrollable day-view** (like a calendar app)
- Push notification banners styled like iOS/Android native — slide down from top
- Parent app home shows child's **"Today at a Glance"** card:
  ```
  ┌─────────────────────────────┐
  │ 👦 Amara Obi • JSS 2A       │
  │ Today: ✅ Present           │
  │ Next: Maths • 10:00 AM      │
  │ Balance: ₦12,000 outstanding│
  └─────────────────────────────┘
  ```

### 🗓️ Timetable Visual Style (Reference: Google Calendar week view)
- 5-column week grid (Mon–Fri) × time slots (7 AM – 4 PM)
- Each class block is a **colored card** with subject name, teacher, and room number
- Color-coded by subject type: Science=blue, Arts=purple, Math=orange, Languages=green
- Clicking a block opens a detail popover (not a full-page navigate)
- Conflict detection: overlapping slots highlighted in red with "Schedule Conflict" badge

### 🏆 Report Card Visual Style (Reference: PowerSchool, Infinite Campus)
- Printable A4-portrait layout with school letterhead (logo + name + address)
- Grade summary table with subject, score, grade letter, teacher comment
- Circular GPA gauge at top-right (like a speedometer — 0.0 to 5.0)
- Attendance summary: "Present: 87 days | Absent: 3 | Late: 2"
- Teacher's comment box in italic serif font (feels handwritten)
- "PUBLISHED" watermark stamp (diagonal, semi-transparent) once Admin locks the card
- Print / Download PDF buttons — prominent, sticky at top of preview

### 🔔 Notification System Visual Style
- Bell icon in top-right navbar with a red badge counter
- Click opens a **slide-in drawer** (right side, 380px wide) — not a dropdown
- Notifications grouped by: Today | Yesterday | Earlier
- Each notification has: icon (colored by type) + title + body preview + timestamp
- Types and icons:
  - 📝 Grade posted → blue
  - ⚠️ Absence alert → red  
  - 💰 Payment received → green
  - 📢 Announcement → amber
  - 🔒 Grade locked → gray
- "Mark all as read" button at top of drawer
- Notification items slide out left on swipe (mobile) to dismiss

### 🌙 Dark Mode Visual Style
- Dark mode is **not just an inversion** — redesign intentionally:
  - Background: `#0F172A` (deep navy, not pure black)
  - Cards: `#1E293B` with `1px solid rgba(255,255,255,0.06)` border
  - Sidebar: `#0B1120` (slightly darker than content)
  - Charts: reduce brightness of colors by 15%, increase contrast of labels
  - Table rows alternate: `#1E293B` / `#172033`
  - Inputs: `#1E293B` background, `#334155` border, white text

---

## 🎨 DESIGN DIRECTION & AESTHETIC

**Theme:** Refined Afro-futurist professional — think clean institutional trust fused with warm, modern energy. The palette should evoke intelligence, warmth, and trustworthiness.

**Color System (CSS variables):**
```css
--primary: #1B4FD8;        /* Deep electric blue — authority */
--primary-light: #3B70F2;
--accent: #F59E0B;         /* Warm amber — warmth, Africa */
--accent-2: #10B981;       /* Emerald green — growth, success */
--surface: #F8FAFF;        /* Soft off-white — clean slate */
--surface-dark: #0F172A;   /* Deep navy — dark mode base */
--text-primary: #0F172A;
--text-muted: #64748B;
--danger: #EF4444;
--border: rgba(27, 79, 216, 0.12);
```

**Typography:**
- Display/Headings: `"Clash Display"` or `"DM Serif Display"` — authoritative and distinctive
- Body: `"Plus Jakarta Sans"` — warm, modern, highly legible
- Monospace (IDs, codes): `"JetBrains Mono"`
- Load from Google Fonts / CDN

**Visual Language:**
- Glassmorphism cards with subtle `backdrop-filter: blur(12px)` on sidebars and modals
- Micro-grid backgrounds (faint dot-grid or line-grid) on hero/dashboard areas
- Smooth page transitions using `framer-motion` (React) or CSS `@keyframes`
- Data stat cards with animated number counters on load
- Sidebar with icon-only collapsed state → full-label expanded state (hover/toggle)
- Dark mode toggle — fully supported with CSS variable swap

---

## 🏗️ APPLICATION STRUCTURE

Build the following **pages/views** with full navigation:

### 1. LOGIN / LANDING PAGE
- Split-screen layout: left = animated school illustration or abstract mesh gradient with floating stat cards ("1,200 students enrolled", "98% attendance rate"); right = login form
- Role selector tabs: Admin | Teacher | Student | Parent — each tab shifts the accent color subtly
- MFA TOTP input screen (step 2 of login) with a 6-digit OTP input with auto-focus progression
- Animated entrance: form slides up, logo fades in, background gradient slowly shifts

### 2. ADMIN DASHBOARD
**KPI Cards Row (animated counter on mount):**
- Total Students | Total Teachers | Fee Collection This Term | Attendance Rate Today

**Main Grid Layout:**
- Left: collapsible sidebar with icons for all modules
- Center: main content area
- Right: activity feed / notifications panel

**Widgets to include:**
- Line chart: "Enrollment over 12 months" (use Recharts or Chart.js)
- Donut chart: "Fee collection by category" (Tuition, Bus, Library, Uniform)
- Recent enrollments table with avatar initials, student ID, grade, status badge
- Upcoming exams calendar (mini month-view)
- Quick action buttons: "Enroll Student", "Post Announcement", "Generate Report"

### 3. STUDENT ENROLLMENT MODULE
- Multi-step form wizard (4 steps) with animated progress bar:
  1. **Personal Info** — Name, DOB (with age validation: reject if below Grade 1 minimum), address, photo upload
  2. **Academic Details** — Grade level, previous school, subjects
  3. **Guardian Info** — Parent name, email, phone, relationship
  4. **Review & Confirm** — Summary card + "Submit" triggers welcome email notification toast
- Duplicate email check with real-time inline validation (red border + shake animation on error)
- On success: confetti animation + Student ID displayed in a styled modal

### 4. DYNAMIC GRADEBOOK
- Table view per class/subject with sticky headers
- Columns: Student Name | Assignments (30%) | Exams (60%) | Attendance (10%) | GPA | Class Rank | Status
- Inline editable cells — click to edit, press Enter to save (with a micro-bounce save animation)
- GPA auto-calculates live as scores are entered
- Grade Lock state: if report card is "Published", cells become read-only with a padlock icon and tooltip "Grade locked — submit a Change Request to edit"
- Grade Change Request modal: teacher fills reason, Admin gets notification badge

### 5. ATTENDANCE MODULE
- Class selector dropdown → loads student roster
- Mark-per-student toggle buttons: **P** (Present) / **A** (Absent) / **L** (Late) / **E** (Excused) — colored chips
- Bulk actions: "Mark All Present" button
- Save triggers: < 2 second save performance indicator (progress bar)
- Automated alert badge: students with 3+ consecutive absences highlighted in red with a warning icon; hovering shows "SMS sent to parent on [date]"
- Monthly attendance summary chart (bar chart per student)

### 6. COMMUNICATION MODULE
**Internal Mailbox:**
- Gmail-style layout: sidebar (Inbox, Sent, Drafts) + message list + message detail panel
- Role-restricted: Parents can only message Teachers; Teachers can message Parents and Admins
- Compose modal with rich text editor (bold, italic, attach file)

**Notice Board:**
- Card grid of announcements with category tags (Holiday, Event, Exam, General)
- Admin "Post Announcement" button → modal with title, body, target audience (All / Grade / Role), expiry date
- Pinned announcements appear with a pin icon and gold border

### 7. FINANCIAL MODULE
**Fee Dashboard:**
- Summary: Total Collected | Outstanding | Overdue — with traffic-light color coding
- Fee categories management table (Tuition, Bus, Library, Uniform) — CRUD with inline edit

**Payment Gateway Integration UI:**
- Payment form with Flutterwave/Paystack button (Nigerian market primary)
- On successful payment: animated checkmark, then auto-generate PDF receipt preview in modal
- Parent's "Payment History" tab: paginated table with date, amount, category, status badge (Paid/Pending/Failed), and "Download Receipt" button

### 8. REPORTS & ANALYTICS PAGE
- Export buttons: PDF / Excel / CSV
- Filters: Date range, Grade, Teacher, Subject
- Charts: Attendance trends, Grade distributions (bell curve), Fee collection vs target
- "Generate Report Card" button per student — preview in modal before publishing

### 9. SETTINGS PAGE
- Profile management (Admin/Teacher/Student/Parent)
- School branding (upload logo, set school name, custom domain for white-label tier)
- Notification preferences (SMS, email, in-app)
- Role & permissions management table
- Security: change password, enable/disable MFA TOTP, session timeout setting (default 30 mins)

---

## ✨ ANIMATIONS & INTERACTIONS (MANDATORY)

Implement ALL of the following:

| Element | Animation |
|---|---|
| Page/route transitions | Fade + slide up (150ms ease-out) |
| Sidebar collapse/expand | Width transition + icon label fade |
| KPI stat counters | Count up from 0 on mount (1.2s ease-out) |
| Form step progression | Slide left/right between steps |
| Data tables loading | Skeleton shimmer placeholder rows |
| Modal open/close | Scale from 0.95 + fade (120ms) |
| Toast notifications | Slide in from top-right, auto-dismiss with progress bar |
| Button hover | Subtle lift (translateY -1px) + shadow deepen |
| Enrollment success | Canvas confetti burst |
| Chart mount | Draw-in animation (strokeDasharray trick or library default) |
| Dark mode toggle | Smooth color variable transition (300ms) |
| Error shake | Horizontal keyframe shake on invalid form submit |
| Attendance chip select | Color fill + scale pop (80ms) |
| Grade lock | Padlock icon spin-lock animation |

---

## 📐 COMPONENT ARCHITECTURE

Structure the React app as follows:

```
/src
  /components
    /ui          → Button, Input, Badge, Modal, Toast, Avatar, Spinner, Skeleton
    /layout      → Sidebar, Topbar, PageWrapper, RoleGuard
    /charts      → KPICard, LineChart, DonutChart, BarChart
    /forms       → MultiStepForm, GradebookCell, AttendancePicker
  /pages
    Login.jsx
    Dashboard.jsx        (Admin)
    TeacherPortal.jsx
    StudentPortal.jsx
    ParentPortal.jsx
    Enrollment.jsx
    Gradebook.jsx
    Attendance.jsx
    Mailbox.jsx
    NoticeBoard.jsx
    Finance.jsx
    Reports.jsx
    Settings.jsx
  /context
    AuthContext.jsx      → role, user, session timeout logic
    ThemeContext.jsx     → dark/light mode
  /hooks
    useCountUp.js        → animated number counter
    useSessionTimeout.js → 30-min inactivity logout
```

---

## 🔒 BUSINESS RULES TO ENFORCE IN UI

1. **Grade Locking (C1):** Once Admin publishes a report card, Gradebook cells are read-only. Show lock icon + tooltip + "Request Grade Change" button.
2. **Age Restriction (C2):** In enrollment form, if calculated age (from DOB) is below the school's configured minimum for Grade 1, show an error: *"Student does not meet the minimum age requirement for this grade level."*
3. **Teacher Deletion Guard (C3):** In Settings > User Management, if a teacher is the sole assigned teacher for an active course, the "Delete" button is disabled with tooltip: *"This teacher is the only instructor for [Course Name]. Reassign the course first."*
4. **Session Timeout:** After 30 minutes of inactivity, show a "Your session is expiring in 60s" countdown modal. If no action, auto-logout and redirect to login.
5. **Absence Alert:** In the Attendance module, visually flag any student with 3+ consecutive absences and show the timestamp of the automated SMS sent to their parent.

---

## 📱 RESPONSIVENESS

- **Desktop (1280px+):** Full sidebar + content grid
- **Tablet (768–1279px):** Icon-only sidebar, stacked cards
- **Mobile (< 768px):** Bottom tab navigation, single-column layout, hamburger menu for sidebar
- All touch targets minimum 44×44px

---

## 🧩 SAMPLE DATA / MOCK STATE

Populate the app with realistic mock data:
- 3 grades (JSS 1, JSS 2, SS 1), 4 subjects each
- 12 students per class with Nigerian names (e.g., Amara Obi, Chukwuemeka Adeyemi)
- Fee categories: Tuition ₦45,000 | Bus ₦12,000 | Library ₦3,500 | Uniform ₦8,000
- 3 teachers, 1 admin user, 5 parent accounts
- Mix of Paid / Pending / Overdue payment statuses

---

## 🚀 DELIVERABLE EXPECTATION

The output should be a **fully working, navigable React application** with:
- All pages listed above built and linked
- Real interactivity (forms submit, tables filter/sort, charts render)
- All animations implemented
- Dark mode working
- Role-based navigation (clicking a role on login loads the correct dashboard)
- Zero placeholder "coming soon" screens — every listed module must be functional

**This is a production-grade, investor-demo-ready frontend. Every pixel matters.**
