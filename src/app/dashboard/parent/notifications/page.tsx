'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Bell, CheckCircle2, AlertTriangle, DollarSign, BookOpen, Megaphone, Lock, Trash2, Check } from 'lucide-react';

const initialNotifications = [
  {
    id: 1, type: 'grade', icon: BookOpen, color: '#1B4FD8',
    title: 'Grade Posted — Mathematics Midterm',
    body: 'Amara Obi scored 88/100 on the Mathematics Midterm Examination. Class average was 74.',
    time: '2 minutes ago', date: 'Today', read: false,
  },
  {
    id: 2, type: 'payment', icon: DollarSign, color: '#10B981',
    title: 'Payment Confirmed — Tuition Fee',
    body: 'Your payment of ₦45,000 for 2nd Term Tuition has been successfully received and confirmed.',
    time: '1 hour ago', date: 'Today', read: false,
  },
  {
    id: 3, type: 'absence', icon: AlertTriangle, color: '#EF4444',
    title: '⚠️ Absence Alert — Amara Obi',
    body: 'Your child was marked absent today (May 14, 2026) in Biology. This is their 2nd absence this month. An SMS was sent to your registered number.',
    time: '3 hours ago', date: 'Today', read: false,
  },
  {
    id: 4, type: 'announcement', icon: Megaphone, color: '#F59E0B',
    title: 'School Announcement — End-of-Term Exams',
    body: 'End-of-term examinations begin June 15th. Please ensure your child is adequately prepared. Full timetable has been shared on the notice board.',
    time: '1 day ago', date: 'Yesterday', read: true,
  },
  {
    id: 5, type: 'grade', icon: BookOpen, color: '#1B4FD8',
    title: 'Grade Posted — English Language',
    body: 'Amara Obi scored 92/100 on the English Comprehension Assignment. Excellent performance — top of the class!',
    time: '2 days ago', date: 'Yesterday', read: true,
  },
  {
    id: 6, type: 'locked', icon: Lock, color: '#64748B',
    title: 'Report Card Published — 1st Term',
    body: 'The 1st Term Report Card for Amara Obi has been published and locked by the school administrator. You can now download it from the Grades section.',
    time: '1 week ago', date: 'Earlier', read: true,
  },
  {
    id: 7, type: 'payment', icon: DollarSign, color: '#10B981',
    title: 'Payment Reminder — Bus Levy Due',
    body: 'Your bus levy payment of ₦12,000 is due on June 1st, 2026. Please ensure timely payment to avoid disruption of bus services.',
    time: '2 days ago', date: 'Earlier', read: true,
  },
];

const typeFilters = [
  { key: 'all', label: 'All' },
  { key: 'grade', label: 'Grades', color: '#1B4FD8' },
  { key: 'payment', label: 'Payments', color: '#10B981' },
  { key: 'absence', label: 'Absences', color: '#EF4444' },
  { key: 'announcement', label: 'Announcements', color: '#F59E0B' },
];

export default function ParentNotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState('all');

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id: number) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const dismiss = (id: number) => setNotifications(prev => prev.filter(n => n.id !== id));

  const filtered = notifications.filter(n => filter === 'all' || n.type === filter);
  const unreadCount = notifications.filter(n => !n.read).length;

  // Group by date label
  const grouped = ['Today', 'Yesterday', 'Earlier'].map(group => ({
    group,
    items: filtered.filter(n => n.date === group),
  })).filter(g => g.items.length > 0);

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Notifications</h2>
          {unreadCount > 0 && (
            <span style={{ background: '#EF4444', color: 'white', fontSize: '0.78rem', fontWeight: 700, padding: '3px 10px', borderRadius: '999px' }}>
              {unreadCount} unread
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <motion.button onClick={markAllRead} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.6rem 1.25rem', borderRadius: '10px', background: 'rgba(27,79,216,0.08)', border: '1.5px solid rgba(27,79,216,0.2)', color: '#1B4FD8', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>
            <Check size={15} /> Mark all as read
          </motion.button>
        )}
      </div>

      {/* Filter Pills */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {typeFilters.map(f => (
          <motion.button key={f.key} onClick={() => setFilter(f.key)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{ padding: '0.45rem 1.1rem', borderRadius: '999px', border: `1.5px solid ${filter === f.key ? (f.color || '#1B4FD8') : 'var(--surface-border)'}`,
              background: filter === f.key ? `${f.color || '#1B4FD8'}15` : 'transparent',
              color: filter === f.key ? (f.color || '#1B4FD8') : 'var(--text-muted)',
              fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.2s' }}>
            {f.label}
          </motion.button>
        ))}
      </div>

      {/* Notification Groups */}
      {grouped.length === 0 ? (
        <motion.div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Bell size={48} color="var(--text-muted)" style={{ margin: '0 auto 1rem', opacity: 0.4 }} />
          <p style={{ color: 'var(--text-muted)' }}>No notifications in this category.</p>
        </motion.div>
      ) : (
        grouped.map(({ group, items }) => (
          <div key={group} style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem', paddingLeft: '0.25rem' }}>
              {group}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AnimatePresence>
                {items.map(n => {
                  const Icon = n.icon;
                  return (
                    <motion.div key={n.id} layout
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0 }} transition={{ duration: 0.25 }}
                      className="glass-card"
                      style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', borderLeft: `4px solid ${n.read ? 'transparent' : n.color}`, opacity: n.read ? 0.85 : 1, position: 'relative', cursor: 'pointer' }}
                      onClick={() => markRead(n.id)}
                      whileHover={{ x: 4 }}
                    >
                      {/* Unread Dot */}
                      {!n.read && <div style={{ position: 'absolute', top: '1rem', right: '1rem', width: 9, height: 9, borderRadius: '50%', background: n.color }} />}

                      {/* Icon */}
                      <div style={{ background: `${n.color}15`, borderRadius: '12px', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={20} color={n.color} />
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: n.read ? 500 : 700, fontSize: '0.92rem', marginBottom: '0.35rem' }}>{n.title}</div>
                        <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{n.body}</p>
                        <div style={{ marginTop: '0.6rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{n.time}</span>
                          {n.read && <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem', color: '#10B981' }}><CheckCircle2 size={11} /> Read</span>}
                        </div>
                      </div>

                      {/* Dismiss */}
                      <motion.button onClick={e => { e.stopPropagation(); dismiss(n.id); }} whileHover={{ scale: 1.1 }}
                        style={{ background: 'rgba(239,68,68,0.08)', border: 'none', borderRadius: '8px', padding: '6px 8px', cursor: 'pointer', color: '#EF4444', flexShrink: 0 }}>
                        <Trash2 size={14} />
                      </motion.button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        ))
      )}
    </motion.div>
  );
}
