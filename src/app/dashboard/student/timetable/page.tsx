'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Printer, Filter, User, Users, BookOpen, X, ExternalLink, Info } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TIME_SLOTS = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'
];

interface ClassData {
  subject: string;
  teacher: string;
  room: string;
  start: string;
  duration: number;
  color: string;
  type: 'lecture' | 'lab' | 'break' | 'club';
  topic?: string;
}

const TIMETABLE_DATA: Record<string, ClassData[]> = {
  'Monday': [
    { subject: 'Mathematics', teacher: 'Mr. Adeyemi', room: 'Room 302', start: '08:00 AM', duration: 1, color: '#1B4FD8', type: 'lecture', topic: 'Quadratic Equations' },
    { subject: 'Break', teacher: 'N/A', room: 'Cafeteria', start: '11:00 AM', duration: 1, color: '#64748B', type: 'break' },
    { subject: 'Further Maths', teacher: 'Mr. Adeyemi', room: 'Lab 1', start: '10:00 AM', duration: 2, color: '#3B70F2', type: 'lab' },
    { subject: 'English', teacher: 'Mrs. Williams', room: 'Room 201', start: '01:00 PM', duration: 1, color: '#10B981', type: 'lecture' },
  ],
  'Tuesday': [
    { subject: 'Physics', teacher: 'Dr. Olatunde', room: 'Room 304', start: '09:00 AM', duration: 1, color: '#F59E0B', type: 'lecture' },
    { subject: 'Lunch', teacher: 'N/A', room: 'Dining Hall', start: '12:00 PM', duration: 1, color: '#64748B', type: 'break' },
    { subject: 'Computer Sci', teacher: 'Engr. Obi', room: 'Lab 2', start: '01:00 PM', duration: 2, color: '#8B5CF6', type: 'lab' },
  ],
  'Wednesday': [
    { subject: 'Chemistry', teacher: 'Dr. Akpan', room: 'Lab 1', start: '08:00 AM', duration: 2, color: '#EC4899', type: 'lab' },
    { subject: 'Mathematics', teacher: 'Mr. Adeyemi', room: 'Room 302', start: '11:00 AM', duration: 1, color: '#1B4FD8', type: 'lecture' },
    { subject: 'Chess Club', teacher: 'Mrs. Bello', room: 'Library', start: '02:00 PM', duration: 1, color: '#6366F1', type: 'club' },
  ],
  'Thursday': [
    { subject: 'Mathematics', teacher: 'Mr. Adeyemi', room: 'Room 302', start: '09:00 AM', duration: 1, color: '#1B4FD8', type: 'lecture' },
    { subject: 'Geography', teacher: 'Mr. Okoro', room: 'Room 401', start: '10:00 AM', duration: 1, color: '#06B6D4', type: 'lecture' },
    { subject: 'English', teacher: 'Mrs. Williams', room: 'Room 201', start: '01:00 PM', duration: 1, color: '#10B981', type: 'lecture' },
  ],
  'Friday': [
    { subject: 'Mathematics', teacher: 'Mr. Adeyemi', room: 'Room 302', start: '08:00 AM', duration: 1, color: '#1B4FD8', type: 'lecture' },
    { subject: 'Assembly', teacher: 'Principal', room: 'Main Hall', start: '10:00 AM', duration: 1, color: '#0F172A', type: 'lecture' },
    { subject: 'Sports', teacher: 'Coach Ibrahim', room: 'Field', start: '01:00 PM', duration: 2, color: '#F97316', type: 'club' },
  ],
};

export default function MyTimetablePage() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [activeClass, setActiveClass] = useState<ClassData | null>(null);

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } };
  const itemVariants = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } };

  return (
    <div style={{ paddingBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>My Timetable</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
            <Calendar size={16} /> <span>JSS 2A • Term 3 Schedule</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button onClick={() => toast.success('Timetable saved to device.')} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', border: '1px solid var(--surface-border)', height: '46px', padding: '0 1.5rem', marginTop: 0, width: 'auto' }}>
            <Printer size={18} /> Print PDF
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '1rem', overflowX: 'auto' }}>
            {DAYS.map(day => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                style={{
                  padding: '0.6rem 1.25rem', borderRadius: '10px', border: 'none', cursor: 'pointer',
                  fontWeight: 700, fontSize: '0.9rem', transition: 'all 0.3s', minWidth: '110px',
                  background: selectedDay === day ? 'rgba(27,79,216,0.1)' : 'transparent',
                  color: selectedDay === day ? '#1B4FD8' : 'var(--text-muted)',
                }}
              >
                {day}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {TIME_SLOTS.map(time => (
                <div key={time} style={{ height: '90px', display: 'flex', alignItems: 'flex-start', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, paddingTop: '4px' }}>
                  {time}
                </div>
              ))}
            </div>

            <div style={{ position: 'relative', borderLeft: '1px solid var(--surface-border)' }}>
              {TIME_SLOTS.map((_, i) => (
                <div key={i} style={{ height: '90px', borderBottom: '1px dashed var(--surface-border)' }} />
              ))}
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={selectedDay}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  {TIMETABLE_DATA[selectedDay].map((cls, idx) => {
                    const startIdx = TIME_SLOTS.indexOf(cls.start);
                    const top = startIdx * 90;
                    const height = cls.duration * 90;

                    return (
                      <motion.div
                        key={idx}
                        onClick={() => setActiveClass(cls)}
                        whileHover={{ scale: 1.01, zIndex: 10 }}
                        style={{
                          position: 'absolute', top: top + 5, left: '10px', right: '10px', height: height - 10,
                          background: 'white', borderRadius: '12px', padding: '1rem', cursor: 'pointer',
                          borderLeft: `5px solid ${cls.color}`, border: '1px solid var(--surface-border)',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                          display: 'flex', flexDirection: 'column', justifyContent: 'center'
                        }}
                      >
                        <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{cls.subject}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                          <User size={12} /> {cls.teacher}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          <MapPin size={12} /> {cls.room}
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card" style={{ background: '#0F172A', color: 'white', border: 'none' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Info size={18} /> Quick Info
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.75rem', opacity: 0.6, marginBottom: '0.2rem' }}>Next Class</div>
                <div style={{ fontSize: '1rem', fontWeight: 700 }}>Mathematics</div>
                <div style={{ fontSize: '0.85rem', opacity: 0.8 }}>08:00 AM • Room 302</div>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.75rem', opacity: 0.6, marginBottom: '0.2rem' }}>Today's Duration</div>
                <div style={{ fontSize: '1rem', fontWeight: 700 }}>6 Hours</div>
              </div>
            </div>
          </div>

          <div className="glass-card">
            <h4 style={{ fontWeight: 700, marginBottom: '1rem' }}>Key Locations</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {['Main Science Lab', 'Multi-Purpose Hall', 'Central Library', 'Sports Complex'].map(loc => (
                <div key={loc} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <MapPin size={16} color="#1B4FD8" />
                  <span>{loc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeClass && (
          <>
            <motion.div onClick={() => setActiveClass(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 300, backdropFilter: 'blur(4px)' }} />
            <motion.div initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }} exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(450px, 90vw)', background: 'white', borderRadius: '24px', zIndex: 301, overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.4)' }}>
              <div style={{ background: activeClass.color, padding: '2rem', color: 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{activeClass.subject}</h3>
                  <button onClick={() => setActiveClass(null)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={24} /></button>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={16} /> {activeClass.start}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={16} /> {activeClass.room}</div>
                </div>
              </div>
              <div style={{ padding: '2rem' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.25rem' }}>INSTRUCTOR</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{activeClass.teacher}</div>
                </div>
                {activeClass.topic && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.25rem' }}>CURRENT TOPIC</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{activeClass.topic}</div>
                  </div>
                )}
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button onClick={() => toast.success('Course materials opened.')} className="btn-primary" style={{ flex: 1, marginTop: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <BookOpen size={18} /> View Materials
                  </button>
                  <button onClick={() => setActiveClass(null)} className="btn-secondary" style={{ flex: 1 }}>Close</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

