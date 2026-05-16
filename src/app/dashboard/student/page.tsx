'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, TrendingUp, Award, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setValue(target); clearInterval(timer); }
      else setValue(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return value;
}

const performanceData = [
  { month: 'Sep', Math: 72, English: 80, Science: 68 },
  { month: 'Oct', Math: 78, English: 83, Science: 74 },
  { month: 'Nov', Math: 85, English: 87, Science: 80 },
  { month: 'Dec', Math: 88, English: 90, Science: 85 },
  { month: 'Jan', Math: 82, English: 88, Science: 88 },
  { month: 'Feb', Math: 91, English: 92, Science: 90 },
];

const upcomingExams = [
  { subject: 'Mathematics', date: 'June 12', type: 'Midterm', color: '#F59E0B' },
  { subject: 'English Language', date: 'June 14', type: 'Essay', color: '#1B4FD8' },
  { subject: 'Biology', date: 'June 18', type: 'Practical', color: '#10B981' },
];

export default function StudentDashboard() {
  const router = useRouter();
  const attendanceCount = useCountUp(94);
  const gradeCount = useCountUp(89);
  const courseCount = useCountUp(6);

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">

      {/* KPI Row */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        {[
          { icon: BookOpen, label: 'Enrolled Courses', value: courseCount, suffix: '', color: '#1B4FD8', path: '/dashboard/student/courses' },
          { icon: CheckCircle2, label: 'Attendance Rate', value: attendanceCount, suffix: '%', color: '#10B981', path: '/dashboard/student/grades' }, // Assuming grades for now
          { icon: TrendingUp, label: 'Average Score', value: gradeCount, suffix: '%', color: '#F59E0B', path: '/dashboard/student/grades' },
          { icon: Award, label: 'Class Rank', value: 3, suffix: 'rd', color: '#8B5CF6', path: '/dashboard/student/grades' },
        ].map(({ icon: Icon, label, value, suffix, color, path }, i) => (
          <motion.div key={i} className="glass-card" 
            style={{ padding: '1.5rem', borderTop: `3px solid ${color}`, cursor: 'pointer' }} 
            variants={itemVariants} 
            whileHover={{ y: -5 }}
            onClick={() => router.push(path)}
          >
            <div style={{ background: `${color}15`, borderRadius: '12px', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <Icon size={22} color={color} />
            </div>
            <div style={{ fontSize: '2.2rem', fontWeight: 700 }}>{value}{suffix}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))', gap: '1.5rem' }}>

        {/* Performance Chart */}
        <motion.div className="glass-card" variants={itemVariants} style={{ gridColumn: 'span 1' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Academic Performance</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="mathGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1B4FD8" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#1B4FD8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="engGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" />
              <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', borderRadius: '10px' }} />
              <Area type="monotone" dataKey="Math" stroke="#1B4FD8" strokeWidth={2} fill="url(#mathGrad)" />
              <Area type="monotone" dataKey="English" stroke="#10B981" strokeWidth={2} fill="url(#engGrad)" />
              <Area type="monotone" dataKey="Science" stroke="#F59E0B" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
            {[['#1B4FD8', 'Math'], ['#10B981', 'English'], ['#F59E0B', 'Science']].map(([color, label]) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                <div style={{ width: 10, height: 3, background: color, borderRadius: '2px' }} />
                {label}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Exams */}
        <motion.div className="glass-card" variants={itemVariants}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={18} color="var(--text-muted)" /> Upcoming Exams
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {upcomingExams.map((exam, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderRadius: '14px', background: `${exam.color}08`, border: `1px solid ${exam.color}22` }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{exam.subject}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{exam.type}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, color: exam.color, fontSize: '0.9rem' }}>{exam.date}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2026</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
