'use client';
import { motion } from 'framer-motion';
import { BookOpen, User, Clock, CheckCircle, ArrowRight, PlayCircle, FileText } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const COURSES = [
  { id: 1, title: 'Mathematics', instructor: 'Mr. Adeyemi', progress: 85, lessons: 12, completed: 10, color: '#1B4FD8' },
  { id: 2, title: 'Further Mathematics', instructor: 'Mr. Adeyemi', progress: 60, lessons: 15, completed: 9, color: '#3B70F2' },
  { id: 3, title: 'Physics', instructor: 'Dr. Olatunde', progress: 45, lessons: 10, completed: 4, color: '#F59E0B' },
  { id: 4, title: 'English Language', instructor: 'Mrs. Williams', progress: 92, lessons: 8, completed: 7, color: '#10B981' },
  { id: 5, title: 'Computer Science', instructor: 'Engr. Obi', progress: 30, lessons: 14, completed: 4, color: '#8B5CF6' },
  { id: 6, title: 'Technical Drawing', instructor: 'Mr. Musa', progress: 75, lessons: 10, completed: 7, color: '#EF4444' },
];

export default function MyCoursesPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>My Courses</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>You are currently enrolled in {COURSES.length} courses.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.7)', padding: '0.4rem', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
          {['All', 'In Progress', 'Completed'].map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: '0.5rem 1.25rem', borderRadius: '8px', border: 'none', cursor: 'pointer',
                fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.2s',
                background: activeFilter === f ? 'var(--primary)' : 'transparent',
                color: activeFilter === f ? 'white' : 'var(--text-muted)',
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {COURSES.map((course) => (
          <motion.div
            key={course.id}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="glass-card"
            style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
          >
            {/* Header */}
            <div style={{ padding: '1.5rem', background: `linear-gradient(135deg, ${course.color}, ${course.color}dd)`, color: 'white' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div style={{ background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '12px' }}>
                  <BookOpen size={24} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 700, background: 'rgba(255,255,255,0.15)', padding: '4px 10px', borderRadius: '30px' }}>
                  <Clock size={14} /> JSS 2A
                </div>
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>{course.title}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.9, fontSize: '0.9rem' }}>
                <User size={16} /> <span>{course.instructor}</span>
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>Course Progress</span>
                  <span style={{ fontWeight: 700, color: course.color }}>{course.progress}%</span>
                </div>
                <div style={{ background: 'rgba(128,128,128,0.1)', height: '8px', borderRadius: '10px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{ background: course.color, height: '100%' }}
                  />
                </div>
                <div style={{ marginTop: '0.6rem', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{course.completed} / {course.lessons} Lessons Completed</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  onClick={() => toast.success('Redirecting to classroom...')}
                  className="btn-primary"
                  style={{ flex: 1, background: course.color, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem', marginTop: 0 }}
                >
                  <PlayCircle size={18} /> Continue
                </button>
                <button
                  onClick={() => toast.info('Syllabus downloaded.')}
                  className="btn-secondary"
                  style={{ width: '48px', height: '44px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px' }}
                >
                  <FileText size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

