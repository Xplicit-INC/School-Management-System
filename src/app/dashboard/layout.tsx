'use client';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, User, Calendar, FileText, Bell, LogOut, CreditCard, Menu, X,
  Users, Settings, ClipboardList, Moon, Sun, ChevronLeft, ChevronRight,
  Home, BarChart2, MessageSquare, DollarSign
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';
import Logo from '../../components/Logo';

const menuItems: Record<string, any[]> = {
  student: [
    { name: 'Overview', icon: Home, path: '/dashboard/student' },
    { name: 'My Courses', icon: BookOpen, path: '/dashboard/student/courses' },
    { name: 'Grades', icon: FileText, path: '/dashboard/student/grades' },
    { name: 'Timetable', icon: Calendar, path: '/dashboard/student/timetable' },
  ],
  parent: [
    { name: 'Child Progress', icon: Home, path: '/dashboard/parent' },
    { name: 'Fee Collection', icon: CreditCard, path: '/dashboard/parent/fees' },
    { name: 'Notifications', icon: Bell, path: '/dashboard/parent/notifications' },
  ],
  teacher: [
    { name: 'Overview', icon: Home, path: '/dashboard/teacher' },
    { name: 'Attendance', icon: ClipboardList, path: '/dashboard/teacher/attendance' },
    { name: 'Marks Management', icon: FileText, path: '/dashboard/teacher/marks' },
    { name: 'My Timetable', icon: Calendar, path: '/dashboard/teacher/timetable' },
  ],
  admin: [
    { name: 'Overview', icon: Home, path: '/dashboard/admin' },
    { name: 'Manage Students', icon: Users, path: '/dashboard/admin/students' },
    { name: 'Manage Teachers', icon: User, path: '/dashboard/admin/teachers' },
    { name: 'Notice Board', icon: Bell, path: '/dashboard/admin/noticeboard' },
    { name: 'Mailbox', icon: MessageSquare, path: '/dashboard/admin/mailbox' },
    { name: 'Finance', icon: DollarSign, path: '/dashboard/admin/finance' },
    { name: 'Reports', icon: BarChart2, path: '/dashboard/admin/logs' },
    { name: 'Settings', icon: Settings, path: '/dashboard/admin/settings' },
  ]
};

const roleColors: Record<string, string> = {
  student: '#F59E0B',
  parent: '#8B5CF6',
  teacher: '#10B981',
  admin: '#1B4FD8',
};

const roleNames: Record<string, string> = {
  student: 'Alex Johnson',
  parent: 'Mr. & Mrs. Johnson',
  teacher: 'Mr. Adeyemi',
  admin: 'System Admin',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const role = pathname.split('/')[2] || 'student';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Close drawer on route change
  useEffect(() => { setMobileMenuOpen(false); }, [pathname]);

  const navs = menuItems[role] || menuItems.student;
  const accent = roleColors[role] || '#1B4FD8';

  const NavLinks = ({ onNav }: { onNav?: () => void }) => (
    <>
      {navs.map((item) => {
        const isActive = pathname === item.path;
        return (
          <Link
            key={item.name}
            href={item.path}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={onNav}
            style={{
              justifyContent: (!isMobile && sidebarCollapsed) ? 'center' : 'flex-start',
              background: isActive ? `${accent}15` : 'transparent',
              color: isActive ? accent : 'var(--text-muted)',
              borderRadius: '12px',
              margin: (!isMobile && sidebarCollapsed) ? '0 12px' : '0',
              paddingLeft: (!isMobile && sidebarCollapsed) ? '0' : '1.25rem',
              transition: 'all 0.2s ease',
            }}
            title={(!isMobile && sidebarCollapsed) ? item.name : undefined}
          >
            <item.icon size={20} style={{ flexShrink: 0 }} />
            <AnimatePresence>
              {(isMobile || !sidebarCollapsed) && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}
                >
                  {item.name}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        );
      })}
      <Link
        href="/"
        className="nav-item"
        onClick={onNav}
        style={{
          marginTop: 'auto',
          color: '#EF4444',
          justifyContent: (!isMobile && sidebarCollapsed) ? 'center' : 'flex-start',
        }}
      >
        <LogOut size={20} style={{ flexShrink: 0 }} />
        <AnimatePresence>
          {(isMobile || !sidebarCollapsed) && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Sign Out
            </motion.span>
          )}
        </AnimatePresence>
      </Link>

      {/* Profile/Avatar at bottom */}
      <div style={{
        marginTop: '1.5rem',
        padding: (!isMobile && sidebarCollapsed) ? '12px 0' : '1.25rem',
        borderTop: '1px solid var(--surface-border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: (!isMobile && sidebarCollapsed) ? 'center' : 'flex-start',
        gap: '0.75rem'
      }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${accent}, ${accent}88)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 700,
          fontSize: '1rem',
          flexShrink: 0,
          boxShadow: `0 4px 12px ${accent}33`
        }}>
          {roleNames[role].charAt(0)}
        </div>
        {(!isMobile && !sidebarCollapsed) && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)', whiteSpace: 'nowrap' }}>{roleNames[role]}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{role}</div>
          </motion.div>
        )}
      </div>
    </>
  );

  return (
    <div className="dashboard-layout" style={{ '--role-accent': accent } as React.CSSProperties}>

      {/* ── DESKTOP SIDEBAR ──────────────────── */}
      <motion.aside
        className="sidebar"
        animate={!isMobile ? { width: sidebarCollapsed ? 80 : 280 } : {}}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        style={!isMobile ? { 
          overflow: 'hidden', 
          minWidth: sidebarCollapsed ? 80 : 280,
          padding: sidebarCollapsed ? '2rem 0' : '2rem 1.5rem'
        } : {}}
      >
        {/* Brand row */}
        <div className="sidebar-brand-row">
          <AnimatePresence>
            {(!sidebarCollapsed || isMobile) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="brand font-display"
                style={{ margin: 0, gap: '0.5rem' }}
              >
                <Logo width={28} height={28} />
                <span>Skol<span style={{ color: '#F59E0B' }}>aris</span></span>
              </motion.div>
            )}
          </AnimatePresence>

          {sidebarCollapsed && !isMobile && (
            <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
              <Logo width={32} height={32} />
            </div>
          )}

          {/* Desktop collapse button */}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{ background: 'rgba(128,128,128,0.08)', border: 'none', borderRadius: '8px', padding: '6px', cursor: 'pointer', color: 'var(--text-muted)', flexShrink: 0 }}
            className="desktop-only"
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Desktop nav */}
        <nav className="desktop-nav" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <NavLinks />
        </nav>
      </motion.aside>

      {/* ── MOBILE SLIDE-IN DRAWER ────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="mobile-overlay-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="mobile-drawer"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            >
              <div className="mobile-drawer-header">
                <div className="brand font-display" style={{ margin: 0, fontSize: '1.4rem', gap: '0.5rem' }}>
                  <Logo width={24} height={24} />
                  <span>Skol<span style={{ color: '#F59E0B' }}>aris</span></span>
                </div>
                <button className="mobile-close-btn" onClick={() => setMobileMenuOpen(false)}>
                  <X size={22} />
                </button>
              </div>

              {/* Role badge */}
              <div style={{ marginBottom: '1rem', padding: '0.6rem 1rem', borderRadius: '10px', background: `${accent}12`, border: `1px solid ${accent}30`, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${accent}88)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>
                  {roleNames[role].charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{roleNames[role]}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{role}</div>
                </div>
              </div>

              <nav className="mobile-drawer-nav">
                <NavLinks onNav={() => setMobileMenuOpen(false)} />
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── MAIN CONTENT ─────────────────────── */}
      <main className="main-content">
        <header className="header">
          {/* Left: hamburger (mobile) + page title */}
          <div className="header-left">
            <button
              className="mobile-menu-btn-header"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              style={{ textTransform: 'capitalize', fontWeight: 700, fontSize: '1.4rem' }}
            >
              {role} Portal
            </motion.h2>
          </div>

          {/* Right: actions */}
          <div className="header-right">
            {/* Notification Bell */}
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="icon-btn"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="notif-dot" />
            </button>

            {/* Dark Mode Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="icon-btn"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}

            <motion.div className="user-profile" whileHover={{ scale: 1.03 }}>
              <span className="user-name">{roleNames[role]}</span>
              <div className="avatar" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}88)` }}>
                {roleNames[role].charAt(0)}
              </div>
            </motion.div>
          </div>
        </header>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          {children}
        </motion.div>
      </main>

      {/* ── NOTIFICATION DRAWER ───────────────── */}
      <AnimatePresence>
        {notifOpen && (
          <>
            <motion.div
              onClick={() => setNotifOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 100 }}
            />
            <motion.div
              className="notif-drawer"
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            >
              <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontWeight: 700 }}>Notifications</h3>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <button 
                    onClick={() => toast.success('All notifications marked as read.')}
                    style={{ background: 'none', border: 'none', color: '#1B4FD8', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500 }}
                  >
                    Mark all read
                  </button>
                  <button onClick={() => setNotifOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
                </div>
              </div>
              <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
                {[
                  { icon: '📝', title: 'Grade Posted', body: 'Math Midterm result is now available', time: '2m ago', color: '#1B4FD8' },
                  { icon: '💰', title: 'Payment Received', body: 'Tuition fee of ₦45,000 confirmed', time: '1h ago', color: '#10B981' },
                  { icon: '⚠️', title: 'Absence Alert', body: 'Amara Obi missed 3 consecutive classes', time: '3h ago', color: '#EF4444' },
                  { icon: '📢', title: 'Announcement', body: 'End-of-term exams start June 15th', time: 'Yesterday', color: '#F59E0B' },
                ].map((n, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    style={{ display: 'flex', gap: '0.875rem', padding: '1rem', borderRadius: '12px', marginBottom: '0.5rem', background: 'rgba(128,128,128,0.04)', border: '1px solid var(--surface-border)', cursor: 'pointer' }}
                    whileHover={{ background: 'rgba(128,128,128,0.08)' }}
                  >
                    <div style={{ width: 40, height: 40, borderRadius: '10px', background: `${n.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{n.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{n.title}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.15rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{n.body}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>{n.time}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
