'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Printer, Filter, Users, BookOpen, ChevronLeft, ChevronRight, X, ExternalLink, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TIME_SLOTS = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'
];

interface ClassData {
  subject: string;
  class: string;
  room: string;
  start: string;
  duration: number;
  color: string;
  topic?: string;
  materials?: string[];
  type?: 'lecture' | 'lab' | 'break' | 'meeting';
}

const TIMETABLE_DATA: Record<string, ClassData[]> = {
  'Monday': [
    { subject: 'Mathematics', class: 'JSS 2A', room: 'Room 302', start: '08:00 AM', duration: 1, color: '#1B4FD8', topic: 'Quadratic Equations', materials: ['Textbook p.142', 'Scientific Calculator'], type: 'lecture' },
    { subject: 'Break', class: 'Cafeteria', room: 'N/A', start: '11:00 AM', duration: 1, color: '#64748B', type: 'break' },
    { subject: 'Further Maths', class: 'SS 3', room: 'Lab 1', start: '10:00 AM', duration: 2, color: '#3B70F2', topic: 'Vector Calculus', materials: ['Graph Paper', 'Projector'], type: 'lab' },
    { subject: 'Algebra I', class: 'JSS 1B', room: 'Room 201', start: '01:00 PM', duration: 1, color: '#10B981', topic: 'Linear Equations', materials: ['Worksheet #4'], type: 'lecture' },
  ],
  'Tuesday': [
    { subject: 'Mathematics', class: 'JSS 2C', room: 'Room 304', start: '09:00 AM', duration: 1, color: '#1B4FD8', topic: 'Geometry Fundamentals', type: 'lecture' },
    { subject: 'Staff Meeting', class: 'Admin Block', room: 'Conf Room', start: '12:00 PM', duration: 1, color: '#8B5CF6', type: 'meeting' },
    { subject: 'Calculus', class: 'SS 3', room: 'Lab 1', start: '02:00 PM', duration: 2, color: '#3B70F2', topic: 'Integration by Parts', type: 'lecture' },
  ],
  'Wednesday': [
    { subject: 'Further Maths', class: 'SS 2', room: 'Room 401', start: '08:00 AM', duration: 2, color: '#3B70F2', topic: 'Probability Theory', type: 'lab' },
    { subject: 'Mathematics', class: 'JSS 2A', room: 'Room 302', start: '11:00 AM', duration: 1, color: '#1B4FD8', topic: 'Trigonometry', type: 'lecture' },
    { subject: 'Personal Study', class: 'Library', room: 'N/A', start: '02:00 PM', duration: 1, color: '#64748B', type: 'break' },
  ],
  'Thursday': [
    { subject: 'Mathematics', class: 'JSS 2B', room: 'Room 303', start: '09:00 AM', duration: 1, color: '#1B4FD8', topic: 'Statistics', type: 'lecture' },
    { subject: 'Further Maths', class: 'SS 3', room: 'Lab 1', start: '10:00 AM', duration: 1, color: '#3B70F2', topic: 'Matrices', type: 'lecture' },
    { subject: 'Algebra I', class: 'JSS 1B', room: 'Room 201', start: '01:00 PM', duration: 1, color: '#10B981', topic: 'Factorization', type: 'lecture' },
  ],
  'Friday': [
    { subject: 'Mathematics', class: 'JSS 2A', room: 'Room 302', start: '08:00 AM', duration: 1, color: '#1B4FD8', topic: 'Weekly Review', type: 'lecture' },
    { subject: 'Staff Briefing', class: 'Staff Room', room: 'Main Hall', start: '11:00 AM', duration: 1, color: '#8B5CF6', type: 'meeting' },
    { subject: 'Tutoring', class: 'Volunteer', room: 'Room 101', start: '02:00 PM', duration: 1, color: '#F59E0B', type: 'lecture' },
  ],
};

export default function DetailedTimetablePage() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [activeClass, setActiveClass] = useState<ClassData | null>(null);

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } };
  const itemVariants = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } };

  return (
    <div style={{ paddingBottom: '3rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>Instructional Schedule</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
            <Calendar size={16} /> <span>Term 3 • Week 12 (Final Exams Preparation)</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button onClick={() => toast.success('Timetable exported.')} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', border: '1px solid var(--surface-border)', height: '46px', padding: '0 1.5rem', marginTop: 0, width: 'auto' }}>
            <Printer size={18} /> Print
          </button>
          <button onClick={() => toast.info('Filters updated.')} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', height: '46px', padding: '0 1.5rem', marginTop: 0, width: 'auto', background: '#1B4FD8' }}>
            <Filter size={18} /> Manage View
          </button>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem', alignItems: 'start' }}>
        
        {/* Left Side: Timetable */}
        <div className="glass-card" style={{ padding: '1.5rem', minHeight: '600px' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '1rem' }}>
            {DAYS.map(day => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                style={{
                  padding: '0.6rem 1.25rem', borderRadius: '10px', border: 'none', cursor: 'pointer',
                  fontWeight: 700, fontSize: '0.9rem', transition: 'all 0.3s',
                  background: selectedDay === day ? 'rgba(27,79,216,0.1)' : 'transparent',
                  color: selectedDay === day ? '#1B4FD8' : 'var(--text-muted)',
                }}
              >
                {day}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '1rem' }}>
            {/* Time Indicators */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {TIME_SLOTS.map(time => (
                <div key={time} style={{ height: '90px', display: 'flex', alignItems: 'flex-start', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, paddingTop: '4px' }}>
                  {time}
                </div>
              ))}
            </div>

            {/* Grid Area */}
            <div style={{ position: 'relative', borderLeft: '1px solid var(--surface-border)' }}>
              {TIME_SLOTS.map((_, i) => (
                <div key={i} style={{ height: '90px', borderBottom: '1px dashed var(--surface-border)' }} />
              ))}
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={selectedDay}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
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
                        whileHover={{ x: 5, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}
                        style={{
                          position: 'absolute', top: top + 5, left: '10px', right: '10px', height: height - 10,
                          background: cls.type === 'break' ? 'rgba(128,128,128,0.05)' : 'white', 
                          borderRadius: '12px', padding: '1rem', cursor: 'pointer',
                          borderLeft: `5px solid ${cls.color}`, border: '1px solid var(--surface-border)',
                          display: 'flex', flexDirection: 'column', justifyContent: 'center'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ fontWeight: 800, fontSize: '1rem', color: cls.type === 'break' ? 'var(--text-muted)' : '#0F172A' }}>{cls.subject}</div>
                            {cls.topic && <div style={{ fontSize: '0.8rem', color: '#1B4FD8', fontWeight: 600, marginTop: '0.2rem' }}>{cls.topic}</div>}
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>{cls.class}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{cls.room}</div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Side: Details & Quick Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card" style={{ background: '#1B4FD8', color: 'white', border: 'none' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={18} /> Today's Focus
            </h4>
            <div style={{ fontSize: '0.9rem', opacity: 0.9, lineHeight: 1.6 }}>
              You have <strong>4 classes</strong> today. The primary focus is on <strong>Quadratic Equations</strong> with JSS 2A.
            </div>
            <button 
              onClick={() => toast.success('Lesson materials sent to students.')}
              style={{ marginTop: '1.5rem', width: '100%', padding: '0.75rem', borderRadius: '10px', border: 'none', background: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 700, cursor: 'pointer' }}
            >
              Push Lesson Plan
            </button>
          </div>

          <div className="glass-card">
            <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '1rem' }}>Preparation Checklist</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {[
                { task: 'Upload Math Quiz', done: true },
                { task: 'Prepare JSS 1B Worksheet', done: false },
                { task: 'Sync Grades with Admin', done: false },
              ].map((t, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
                  <div style={{ width: 18, height: 18, borderRadius: '4px', border: '2px solid var(--primary)', background: t.done ? 'var(--primary)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {t.done && <X size={12} color="white" />}
                  </div>
                  <span style={{ textDecoration: t.done ? 'line-through' : 'none', color: t.done ? 'var(--text-muted)' : 'var(--text-main)' }}>{t.task}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Class Detail Modal */}
      <AnimatePresence>
        {activeClass && (
          <>
            <motion.div onClick={() => setActiveClass(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 300, backdropFilter: 'blur(4px)' }} />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(500px, 90vw)', background: 'white', borderRadius: '24px', zIndex: 301, overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.4)' }}
            >
              <div style={{ background: activeClass.color, padding: '2rem', color: 'white', position: 'relative' }}>
                <button onClick={() => setActiveClass(null)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer' }}><X size={18} /></button>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', opacity: 0.8, letterSpacing: '0.05em' }}>{activeClass.type} SESSION</div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.5rem' }}>{activeClass.subject}</h3>
                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}><Clock size={16} /> {activeClass.start}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}><Users size={16} /> {activeClass.class}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}><MapPin size={16} /> {activeClass.room}</div>
                </div>
              </div>
              <div style={{ padding: '2rem' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h5 style={{ fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.8rem', textTransform: 'uppercase' }}>Lesson Topic</h5>
                  <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>{activeClass.topic || 'General Session'}</p>
                </div>
                {activeClass.materials && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h5 style={{ fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.75rem', fontSize: '0.8rem', textTransform: 'uppercase' }}>Required Materials</h5>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {activeClass.materials.map(m => (
                        <span key={m} style={{ padding: '0.4rem 0.8rem', background: 'rgba(27,79,216,0.05)', color: '#1B4FD8', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600 }}>{m}</span>
                      ))}
                    </div>
                  </div>
                )}
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <motion.button onClick={() => { toast.success('Journal entry opened.'); setActiveClass(null); }} whileHover={{ scale: 1.02 }} style={{ flex: 1, padding: '0.9rem', borderRadius: '12px', border: 'none', background: '#1B4FD8', color: 'white', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <ExternalLink size={18} /> Open Lesson Journal
                  </motion.button>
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
