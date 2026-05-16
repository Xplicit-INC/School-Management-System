'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Award, Download, Filter, ChevronDown, CheckCircle2, AlertCircle, X, Calendar, Clock, MapPin } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useState } from 'react';
import { toast } from 'sonner';

const GRADE_DATA = [
  { subject: 'Mathematics', score: 88, grade: 'A', status: 'Excellent', color: '#1B4FD8' },
  { subject: 'English Language', score: 92, grade: 'A+', status: 'Outstanding', color: '#10B981' },
  { subject: 'Physics', score: 76, grade: 'B', status: 'Good', color: '#F59E0B' },
  { subject: 'Chemistry', score: 82, grade: 'A-', status: 'Very Good', color: '#8B5CF6' },
  { subject: 'Further Maths', score: 90, grade: 'A', status: 'Excellent', color: '#3B70F2' },
  { subject: 'Computer Science', score: 95, grade: 'A+', status: 'Outstanding', color: '#6366F1' },
];

const PERFORMANCE_HISTORY = [
  { month: 'Jan', score: 78 },
  { month: 'Feb', score: 82 },
  { month: 'Mar', score: 80 },
  { month: 'Apr', score: 89 },
  { month: 'May', score: 91 },
];

export default function MyGradesPage() {
  const [selectedTerm, setSelectedTerm] = useState('First Term 2026');

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em' }}>Academic Performance</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Track your progress and exam results across all subjects.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button onClick={() => toast.success('Report card download started.')} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', border: '1px solid var(--surface-border)', height: '46px', padding: '0 1.5rem', marginTop: 0, width: 'auto' }}>
            <Download size={18} /> Download Report
          </button>
          <div style={{ position: 'relative' }}>
            <select 
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value)}
              style={{ appearance: 'none', background: 'white', border: '1px solid var(--surface-border)', borderRadius: '12px', padding: '0 2.5rem 0 1.25rem', height: '46px', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', outline: 'none' }}
            >
              <option>First Term 2026</option>
              <option>Second Term 2025</option>
              <option>Third Term 2025</option>
            </select>
            <ChevronDown size={16} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }} />
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="stats-grid" style={{ marginBottom: '2.5rem' }}>
        {[
          { label: 'Overall Average', value: '87.2%', icon: TrendingUp, color: '#1B4FD8' },
          { label: 'Class Average', value: '72.4%', icon: Award, color: '#8B5CF6' },
          { label: 'Class Percentile', value: 'Top 5%', icon: CheckCircle2, color: '#10B981' },
          { label: 'Attendance', value: '96%', icon: CheckCircle2, color: '#F59E0B' },
        ].map(({ label, value, icon: Icon, color }, i) => (
          <motion.div key={i} className="glass-card" style={{ padding: '1.5rem', borderTop: `3px solid ${color}` }} variants={itemVariants} whileHover={{ y: -4 }}>
            <div style={{ background: `${color}15`, borderRadius: '12px', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <Icon size={22} color={color} />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{label}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem', marginBottom: '2.5rem' }}>
        {/* Grades Table */}
        <motion.div className="glass-card" style={{ padding: 0, overflow: 'hidden' }} variants={itemVariants}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem' }}>Subject Breakdown</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{selectedTerm}</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'rgba(128,128,128,0.03)' }}>
                  <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Subject</th>
                  <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Score</th>
                  <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Grade</th>
                  <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {GRADE_DATA.map((item, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                    <td style={{ padding: '1.25rem 1.5rem', fontWeight: 600, fontSize: '0.95rem' }}>{item.subject}</td>
                    <td style={{ padding: '1.25rem 1.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '1rem', minWidth: '40px' }}>{item.score}</span>
                        <div style={{ flex: 1, background: 'rgba(128,128,128,0.1)', height: '6px', borderRadius: '10px', minWidth: '100px', overflow: 'hidden' }}>
                          <div style={{ background: item.color, width: `${item.score}%`, height: '100%' }} />
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem' }}>
                      <span style={{ fontWeight: 800, fontSize: '1.1rem', color: item.color }}>{item.grade}</span>
                    </td>
                    <td style={{ padding: '1.25rem 1.5rem' }}>
                      <span style={{ padding: '4px 12px', borderRadius: '20px', background: `${item.color}15`, color: item.color, fontSize: '0.75rem', fontWeight: 700 }}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Performance Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <motion.div className="glass-card" variants={itemVariants} style={{ flex: 1 }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '2rem' }}>Performance Trend</h3>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PERFORMANCE_HISTORY}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1B4FD8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#1B4FD8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.1)" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} domain={[60, 100]} />
                  <Tooltip 
                    contentStyle={{ background: 'white', borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                    itemStyle={{ fontWeight: 700, color: '#1B4FD8' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#1B4FD8" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(27,79,216,0.05)', borderRadius: '12px', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
              <TrendingUp size={20} color="#1B4FD8" />
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                Your average score has increased by <strong>4.2%</strong> compared to the previous month. Keep it up!
              </p>
            </div>
          </motion.div>

          <motion.div className="glass-card" variants={itemVariants} style={{ background: 'linear-gradient(135deg, #0F172A, #1E293B)', color: 'white', border: 'none' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px', borderRadius: '12px' }}>
                <Award size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>Position in Class</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>3rd / 120</div>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', opacity: 0.8, lineHeight: 1.6 }}>
              You have maintained a <strong>Top 5%</strong> ranking in JSS 2 throughout the current term.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Test Scores Section */}
      <motion.div className="glass-card" style={{ padding: 0, overflow: 'hidden' }} variants={itemVariants}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontWeight: 700, fontSize: '1.1rem' }}>Test Scores & Continuous Assessments</h3>
          <button 
            onClick={() => setHistoryOpen(true)}
            className="btn-secondary" 
            style={{ width: 'auto', marginTop: 0, fontSize: '0.85rem' }}
          >
            View History
          </button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(128,128,128,0.03)' }}>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Subject</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Test Title</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Score</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Weight</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'left', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {[
                { subject: 'Mathematics', title: 'Mid-Term Test', score: 28, total: 30, weight: '30%', date: 'Oct 12', color: '#1B4FD8' },
                { subject: 'Physics', title: 'Quiz 1', score: 14, total: 20, weight: '10%', date: 'Oct 05', color: '#F59E0B' },
                { subject: 'English Language', title: 'Essay Assignment', score: 18, total: 20, weight: '20%', date: 'Oct 18', color: '#10B981' },
                { subject: 'Chemistry', title: 'Lab Assessment', score: 25, total: 30, weight: '15%', date: 'Oct 20', color: '#8B5CF6' },
              ].map((test, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                  <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>{test.subject}</td>
                  <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{test.title}</td>
                  <td style={{ padding: '1rem 1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: 700, color: test.score / test.total > 0.7 ? '#10B981' : '#F59E0B' }}>{test.score} / {test.total}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({Math.round((test.score / test.total) * 100)}%)</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{test.weight}</td>
                  <td style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{test.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* History Modal */}
      <AnimatePresence>
        {historyOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setHistoryOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 300, backdropFilter: 'blur(4px)' }} 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} 
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }} 
              exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(700px, 95vw)', maxHeight: '85vh', background: 'white', borderRadius: '24px', zIndex: 301, overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.4)', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ background: '#1B4FD8', padding: '1.5rem 2rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Full Assessment History</h3>
                  <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>Complete record of all tests and CA for the current term</p>
                </div>
                <button onClick={() => setHistoryOpen(false)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer', width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <X size={20} />
                </button>
              </div>
              <div style={{ padding: '2rem', overflowY: 'auto', flex: 1 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    { subject: 'Mathematics', title: 'Mid-Term Test', score: 28, total: 30, date: 'Oct 12' },
                    { subject: 'Physics', title: 'Quiz 1', score: 14, total: 20, date: 'Oct 05' },
                    { subject: 'Further Maths', title: 'Weekly Drill', score: 10, total: 10, date: 'Oct 02' },
                    { subject: 'English', title: 'Essay Assignment', score: 18, total: 20, date: 'Oct 18' },
                    { subject: 'Chemistry', title: 'Lab Assessment', score: 25, total: 30, date: 'Oct 20' },
                    { subject: 'Computer Sci', title: 'Coding Project', score: 45, total: 50, date: 'Oct 15' },
                    { subject: 'Mathematics', title: 'Weekly Quiz', score: 9, total: 10, date: 'Sep 25' },
                  ].map((h, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(128,128,128,0.05)', borderRadius: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', background: 'white', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                          <Calendar size={18} color="#1B4FD8" />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{h.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{h.subject} • {h.date}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 800, color: h.score/h.total > 0.8 ? '#10B981' : '#1B4FD8' }}>{h.score} / {h.total}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{Math.round((h.score/h.total)*100)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ padding: '1.5rem 2rem', background: 'rgba(128,128,128,0.03)', borderTop: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={() => setHistoryOpen(false)} className="btn-primary" style={{ width: 'auto', marginTop: 0, padding: '0.75rem 2rem' }}>Close History</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}



