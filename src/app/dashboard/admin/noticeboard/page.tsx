'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Pin, Bell, Calendar, BookOpen, Plus, X, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const CATEGORIES = ['All', 'Holiday', 'Event', 'Exam', 'General'];
const catColors: Record<string, string> = { Holiday: '#EF4444', Event: '#8B5CF6', Exam: '#F59E0B', General: '#1B4FD8' };

const initialNotices = [
  { id: 1, title: 'End-of-Term Examinations', body: 'All end-of-term examinations commence June 15th. Students are advised to review their timetables and prepare accordingly.', category: 'Exam', date: 'May 12, 2026', pinned: true, audience: 'All' },
  { id: 2, title: 'Cultural Day Celebration', body: 'The annual Cultural Day is scheduled for June 5th. All students are encouraged to wear their traditional attire and participate in cultural showcases.', category: 'Event', date: 'May 10, 2026', pinned: false, audience: 'All' },
  { id: 3, title: 'School Closure — Workers\' Day', body: 'In observance of Workers\' Day, the school will be closed on May 27th. Normal activities resume May 28th.', category: 'Holiday', date: 'May 8, 2026', pinned: false, audience: 'All' },
  { id: 4, title: 'Library Hours Extended', body: 'The school library will now remain open until 6 PM on weekdays to support student study in preparation for exams.', category: 'General', date: 'May 5, 2026', pinned: false, audience: 'All' },
];

export default function NoticeBoardPage() {
  const [notices, setNotices] = useState(initialNotices);
  const [filter, setFilter] = useState('All');
  const [compose, setCompose] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newCat, setNewCat] = useState('General');

  const filtered = notices.filter(n => filter === 'All' || n.category === filter);
  const pinned = filtered.filter(n => n.pinned);
  const regular = filtered.filter(n => !n.pinned);

  const addNotice = () => {
    if (!newTitle) {
      toast.error('Please enter a title for the announcement.');
      return;
    }
    setNotices([{ id: Date.now(), title: newTitle, body: newBody, category: newCat, date: new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' }), pinned: false, audience: 'All' }, ...notices]);
    setNewTitle(''); setNewBody(''); setCompose(false);
    toast.success('Announcement posted successfully!');
  };

  const deleteNotice = (id: number) => {
    setNotices(notices.filter(n => n.id !== id));
    toast.success('Announcement deleted.');
  };

  const NoticeCard = ({ notice }: { notice: typeof initialNotices[0] }) => (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="glass-card"
      style={{ padding: '1.5rem', border: notice.pinned ? `2px solid ${catColors[notice.category] || '#1B4FD8'}` : '1px solid var(--surface-border)', position: 'relative', overflow: 'hidden' }}
      whileHover={{ y: -3, boxShadow: notice.pinned ? `0 8px 32px ${catColors[notice.category]}22` : undefined }}
    >
      {notice.pinned && (
        <div style={{ position: 'absolute', top: 0, right: 0, background: catColors[notice.category] || '#1B4FD8', padding: '4px 12px', borderBottomLeftRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'white', fontSize: '0.75rem', fontWeight: 700 }}>
          <Pin size={11} /> PINNED
        </div>
      )}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <span style={{ padding: '0.25rem 0.7rem', borderRadius: '999px', background: `${catColors[notice.category] || '#1B4FD8'}15`, color: catColors[notice.category] || '#1B4FD8', fontSize: '0.75rem', fontWeight: 700, flexShrink: 0 }}>
          {notice.category}
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: 'auto', flexShrink: 0 }}>{notice.date}</span>
        <button onClick={() => deleteNotice(notice.id)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }} title="Delete">
          <Trash2 size={16} />
        </button>
      </div>
      <h4 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.6rem' }}>{notice.title}</h4>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{notice.body}</p>
    </motion.div>
  );

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Notice Board</h2>
        <motion.button onClick={() => setCompose(true)} className="btn-primary"
          style={{ width: 'auto', marginTop: 0, padding: '0.75rem 1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center', background: '#1B4FD8' }}
          whileHover={{ scale: 1.03 }}>
          <Plus size={18} /> Post Announcement
        </motion.button>
      </div>

      {/* Category Filters */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {CATEGORIES.map(cat => (
          <motion.button key={cat} onClick={() => setFilter(cat)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{ padding: '0.5rem 1.25rem', borderRadius: '999px', border: `1.5px solid ${filter === cat ? catColors[cat] || '#1B4FD8' : 'var(--surface-border)'}`,
              background: filter === cat ? `${catColors[cat] || '#1B4FD8'}15` : 'transparent',
              color: filter === cat ? catColors[cat] || '#1B4FD8' : 'var(--text-muted)',
              fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s' }}>
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Pinned Notices */}
      {pinned.length > 0 && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            <Pin size={14} /> Pinned Announcements
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <AnimatePresence>{pinned.map(n => <NoticeCard key={n.id} notice={n} />)}</AnimatePresence>
          </div>
        </>
      )}

      {/* Regular Notices */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1rem' }}>
        <AnimatePresence>{regular.map(n => <NoticeCard key={n.id} notice={n} />)}</AnimatePresence>
      </div>

      {/* Compose Modal */}
      <AnimatePresence>
        {compose && (
          <>
            <motion.div onClick={() => setCompose(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 200 }} />
            <motion.div initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }} exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} transition={{ type: 'spring', stiffness: 120 }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(520px, calc(100vw - 2rem))', background: 'var(--surface)', borderRadius: '20px', zIndex: 201, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.2)' }}>
              <div style={{ padding: '1.25rem 1.5rem', background: '#1B4FD8', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700 }}>Post New Announcement</span>
                <button onClick={() => setCompose(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Title</label><input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Announcement title..." /></div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Category</label>
                  <select value={newCat} onChange={e => setNewCat(e.target.value)}>
                    {['Holiday', 'Event', 'Exam', 'General'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Target Audience</label><select><option>All</option><option>JSS 1</option><option>JSS 2</option><option>SS 1</option><option>Teachers only</option></select></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Message</label><textarea value={newBody} onChange={e => setNewBody(e.target.value)} placeholder="Write your announcement..." rows={4} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', border: '1.5px solid var(--surface-border)', background: 'rgba(241,245,249,0.8)', color: 'var(--text-main)', resize: 'none', outline: 'none' }} /></div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                  <button onClick={() => setCompose(false)} className="btn-secondary">Cancel</button>
                  <motion.button onClick={addNotice} className="btn-primary" style={{ width: 'auto', marginTop: 0, padding: '0.7rem 1.5rem', background: '#1B4FD8' }} whileHover={{ scale: 1.02 }}>Post Announcement</motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
