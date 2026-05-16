'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Send, Edit, Search, Inbox, X, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const threads = [
  { id: 1, sender: 'Mr. Adeyemi', role: 'T', subject: 'Amara Obi — Midterm Result', preview: 'Amara performed excellently this term. Her score was...', time: '10:24 AM', unread: true, color: '#10B981' },
  { id: 2, sender: 'Admin Office', role: 'A', subject: 'Term Fee Reminder', preview: 'This is a reminder that the second-term fees are due...', time: 'Yesterday', unread: true, color: '#1B4FD8' },
  { id: 3, sender: 'Mrs. Nwosu', role: 'T', subject: 'Science Practical Rescheduled', preview: 'The science practical for JSS 2 has been moved to...', time: 'Mon', unread: false, color: '#10B981' },
  { id: 4, sender: 'Admin Office', role: 'A', subject: 'End of Term Schedule', preview: 'Please find attached the full end-of-term timetable...', time: 'Fri', unread: false, color: '#1B4FD8' },
];

export default function MailboxPage() {
  const [threadList, setThreadList] = useState(threads);
  const [selected, setSelected] = useState(threadList[0]);
  const [compose, setCompose] = useState(false);
  
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [replyBody, setReplyBody] = useState('');

  const handleSend = () => {
    if (!composeTo || !composeBody) {
      toast.error('Please specify a recipient and a message.');
      return;
    }
    const newThread = {
      id: Date.now(),
      sender: 'System Admin',
      role: 'A',
      subject: composeSubject || 'No Subject',
      preview: composeBody.substring(0, 50) + '...',
      time: 'Just now',
      unread: false,
      color: '#1B4FD8'
    };
    setThreadList([newThread, ...threadList]);
    setComposeTo('');
    setComposeSubject('');
    setComposeBody('');
    setCompose(false);
    toast.success('Message sent successfully!');
    setSelected(newThread);
  };

  const handleReply = () => {
    if (!replyBody) {
      toast.error('Reply cannot be empty.');
      return;
    }
    setReplyBody('');
    toast.success('Reply sent to ' + selected.sender);
  };

  const handleDelete = () => {
    const updated = threadList.filter(t => t.id !== selected.id);
    setThreadList(updated);
    toast.success('Conversation deleted.');
    if (updated.length > 0) {
      setSelected(updated[0]);
    } else {
      setSelected(null as any);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Mailbox</h2>
        <motion.button onClick={() => setCompose(true)} className="btn-primary"
          style={{ width: 'auto', marginTop: 0, padding: '0.75rem 1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center', background: '#1B4FD8' }}
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Edit size={18} /> Compose
        </motion.button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1.5rem', minHeight: '60vh' }} className="mailbox-grid">

        {/* Thread List */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <Inbox size={16} color="var(--text-muted)" />
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Inbox</span>
            <span style={{ marginLeft: 'auto', background: '#1B4FD8', color: 'white', fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', borderRadius: '999px' }}>2</span>
          </div>
          <div style={{ padding: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0.75rem', background: 'rgba(128,128,128,0.06)', borderRadius: '8px', marginBottom: '0.5rem' }}>
              <Search size={14} color="var(--text-muted)" />
              <input type="text" placeholder="Search messages..." style={{ background: 'none', border: 'none', outline: 'none', fontSize: '0.85rem', color: 'var(--text-main)', width: '100%' }} />
            </div>
          </div>
          {threadList.map((t) => (
            <motion.div key={t.id} onClick={() => setSelected(t)} whileHover={{ background: 'rgba(27,79,216,0.04)' }}
              style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--surface-border)', cursor: 'pointer', background: selected.id === t.id ? 'rgba(27,79,216,0.08)' : 'transparent', transition: 'background 0.2s' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: `${t.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', color: t.color, flexShrink: 0, position: 'relative' }}>
                  {t.sender.charAt(0)}
                  <span style={{ position: 'absolute', bottom: -2, right: -2, background: t.color, color: 'white', fontSize: '0.6rem', fontWeight: 700, padding: '1px 4px', borderRadius: '4px' }}>{t.role}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: t.unread ? 700 : 500, fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.sender}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', flexShrink: 0, marginLeft: '0.5rem' }}>{t.time}</span>
                  </div>
                  <div style={{ fontSize: '0.83rem', fontWeight: t.unread ? 600 : 400 }}>{t.subject}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.preview}</div>
                </div>
                {t.unread && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#1B4FD8', flexShrink: 0, marginTop: '0.3rem' }} />}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Message Detail */}
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div key={selected.id} className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--surface-border)' }}>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>{selected.subject}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: `${selected.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', color: selected.color }}>
                    {selected.sender.charAt(0)}
                  </div>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{selected.sender}</span>
                    <span style={{ marginLeft: '0.5rem', background: `${selected.color}18`, color: selected.color, fontSize: '0.72rem', fontWeight: 700, padding: '2px 7px', borderRadius: '4px' }}>
                      {selected.role === 'T' ? 'Teacher' : 'Admin'}
                    </span>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{selected.time}</div>
                  </div>
                </div>
              </div>
              <button onClick={handleDelete} style={{ background: 'rgba(239,68,68,0.1)', border: 'none', color: '#EF4444', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 600 }}>
                <Trash2 size={16} /> Delete
              </button>
            </div>
            <div style={{ lineHeight: 1.8, color: 'var(--text-main)', fontSize: '0.95rem' }}>
              <p>Dear Parent,</p><br />
              <p>{selected.preview} Please review the attached report for full details of the academic performance this term. We are pleased to note consistent improvement across major subjects and particularly commend the student's dedication to coursework.</p><br />
              <p>Regards,<br /><strong>{selected.sender}</strong></p>
            </div>
            <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--surface-border)' }}>
              <textarea value={replyBody} onChange={(e) => setReplyBody(e.target.value)} placeholder="Reply..." rows={3} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '10px', border: '1.5px solid var(--surface-border)', background: 'rgba(241,245,249,0.8)', color: 'var(--text-main)', fontSize: '0.9rem', resize: 'none', outline: 'none' }} />
              <motion.button onClick={handleReply} className="btn-primary" style={{ width: 'auto', marginTop: '0.75rem', padding: '0.6rem 1.25rem', display: 'flex', gap: '0.5rem', alignItems: 'center', background: '#1B4FD8', fontSize: '0.9rem' }} whileHover={{ scale: 1.02 }}>
                <Send size={16} /> Send Reply
              </motion.button>
            </div>
          </motion.div>
          ) : (
            <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px', color: 'var(--text-muted)' }}>
              Select a conversation to read
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Compose Modal */}
      <AnimatePresence>
        {compose && (
          <>
            <motion.div onClick={() => setCompose(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 200 }} />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 40 }} transition={{ type: 'spring', stiffness: 120 }}
              style={{ position: 'fixed', bottom: '2rem', right: '2rem', width: 480, background: 'var(--surface)', borderRadius: '20px', boxShadow: '0 24px 64px rgba(0,0,0,0.2)', zIndex: 201, overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.5rem', background: '#1B4FD8', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700 }}>New Message</span>
                <button onClick={() => setCompose(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input value={composeTo} onChange={e => setComposeTo(e.target.value)} type="text" placeholder="To: (Teacher / Admin)" style={{ padding: '0.75rem', borderRadius: '8px', border: '1.5px solid var(--surface-border)', background: 'rgba(241,245,249,0.8)', color: 'var(--text-main)', outline: 'none' }} />
                <input value={composeSubject} onChange={e => setComposeSubject(e.target.value)} type="text" placeholder="Subject" style={{ padding: '0.75rem', borderRadius: '8px', border: '1.5px solid var(--surface-border)', background: 'rgba(241,245,249,0.8)', color: 'var(--text-main)', outline: 'none' }} />
                <textarea value={composeBody} onChange={e => setComposeBody(e.target.value)} rows={5} placeholder="Write your message..." style={{ padding: '0.75rem', borderRadius: '8px', border: '1.5px solid var(--surface-border)', background: 'rgba(241,245,249,0.8)', color: 'var(--text-main)', resize: 'none', outline: 'none' }} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                  <button onClick={() => setCompose(false)} className="btn-secondary">Discard</button>
                  <motion.button onClick={handleSend} className="btn-primary" style={{ width: 'auto', marginTop: 0, padding: '0.6rem 1.25rem', display: 'flex', gap: '0.5rem', alignItems: 'center', background: '#1B4FD8', fontSize: '0.9rem' }} whileHover={{ scale: 1.02 }}>
                    <Send size={16} /> Send
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
