'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { GraduationCap, Users, DollarSign, ClipboardCheck, TrendingUp, TrendingDown, Plus, Bell, FileText } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

// Animated number counter hook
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

// Sparkline data generator
const sparkData = (base: number) =>
  Array.from({ length: 7 }, (_, i) => ({ v: base + Math.floor(Math.sin(i) * base * 0.1 + Math.random() * base * 0.08) }));

const enrollmentData = [
  { month: 'Sep', students: 1080 }, { month: 'Oct', students: 1120 },
  { month: 'Nov', students: 1160 }, { month: 'Dec', students: 1140 },
  { month: 'Jan', students: 1190 }, { month: 'Feb', students: 1210 },
  { month: 'Mar', students: 1240 },
];

const feeData = [
  { name: 'Tuition', collected: 1800000, target: 2400000 },
  { name: 'Bus', collected: 480000, target: 576000 },
  { name: 'Library', collected: 168000, target: 168000 },
  { name: 'Uniform', collected: 320000, target: 384000 },
];

const recentStudents = [
  { name: 'Amara Obi', id: 'STU-2401', grade: 'JSS 2', status: 'Active', initials: 'AO' },
  { name: 'Chukwuemeka Adeyemi', id: 'STU-2402', grade: 'SS 1', status: 'Active', initials: 'CA' },
  { name: 'Fatima Al-Hassan', id: 'STU-2403', grade: 'JSS 1', status: 'Pending', initials: 'FA' },
  { name: 'Oluwaseun Bello', id: 'STU-2404', grade: 'SS 1', status: 'Active', initials: 'OB' },
];

function KPICard({ icon: Icon, label, value, trend, trendUp, color, sparkBase, path, onClick }: any) {
  const count = useCountUp(value);
  const data = sparkData(sparkBase);
  const displayValue = label.includes('Fee') ? `₦${(count / 1000000).toFixed(1)}M` : label.includes('Rate') ? `${count}%` : count.toLocaleString();

  return (
    <motion.div
      className="glass-card"
      style={{ padding: '1.5rem', cursor: 'pointer', borderTop: `3px solid ${color}` }}
      whileHover={{ y: -5, boxShadow: `0 12px 32px ${color}22` }}
      onClick={onClick}
      transition={{ duration: 0.2 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div style={{ background: `${color}15`, borderRadius: '12px', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={22} color={color} />
        </div>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', fontWeight: 600, color: trendUp ? '#10B981' : '#EF4444' }}>
          {trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {trend}
        </span>
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.25rem' }}>{displayValue}</div>
      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>{label}</div>
      {/* Sparkline */}
      <div style={{ height: 40, marginTop: '0.5rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`spark-${label}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#spark-${label})`} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">

      {/* KPI Strip */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '2rem' }}>
        <KPICard icon={GraduationCap} label="Total Students" value={1240} trend="↑ 12% this term" trendUp color="#1B4FD8" sparkBase={1200} onClick={() => router.push('/dashboard/admin/students')} />
        <KPICard icon={Users} label="Active Teachers" value={48} trend="↑ 4% this term" trendUp color="#10B981" sparkBase={46} onClick={() => router.push('/dashboard/admin/teachers')} />
        <KPICard icon={DollarSign} label="Fee Collection" value={2300000} trend="↑ 8% vs target" trendUp color="#F59E0B" sparkBase={2100000} onClick={() => router.push('/dashboard/admin/finance')} />
        <KPICard icon={ClipboardCheck} label="Attendance Rate" value={94} trend="↓ 1.2% yesterday" trendUp={false} color="#8B5CF6" sparkBase={90} onClick={() => router.push('/dashboard/admin/logs')} />
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px, 100%), 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>

        {/* Enrollment Chart */}
        <motion.div className="glass-card" variants={itemVariants}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Enrollment Trend
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 400 }}>Last 7 months</span>
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={enrollmentData}>
              <defs>
                <linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1B4FD8" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#1B4FD8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', borderRadius: '10px' }} />
              <Area type="monotone" dataKey="students" stroke="#1B4FD8" strokeWidth={2.5} fill="url(#enrollGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Fee Collection Chart */}
        <motion.div className="glass-card" variants={itemVariants}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Fee Collection by Category</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {feeData.map((item, i) => {
              const pct = Math.round((item.collected / item.target) * 100);
              const colors = ['#1B4FD8', '#10B981', '#F59E0B', '#8B5CF6'];
              return (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                    <span style={{ fontWeight: 500 }}>{item.name}</span>
                    <span style={{ color: 'var(--text-muted)' }}>₦{(item.collected / 1000).toFixed(0)}k / ₦{(item.target / 1000).toFixed(0)}k</span>
                  </div>
                  <div style={{ background: 'rgba(128,128,128,0.1)', borderRadius: '999px', height: 8, overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, delay: i * 0.15, ease: 'easeOut' }}
                      style={{ height: '100%', background: colors[i], borderRadius: '999px' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '1.5rem' }}>

        {/* Recent Enrollments */}
        <motion.div className="glass-card" variants={itemVariants} style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontWeight: 700 }}>Recent Enrollments</h3>
            <motion.button 
              className="btn-primary" 
              style={{ width: 'auto', marginTop: 0, padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }} 
              whileHover={{ scale: 1.03 }}
              onClick={() => router.push('/dashboard/admin/students')}
            >
              <Plus size={14} /> Enroll Student
            </motion.button>
          </div>
          {recentStudents.map((s, i) => (
            <motion.div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem', borderBottom: '1px solid var(--surface-border)' }} whileHover={{ background: 'rgba(128,128,128,0.04)' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #1B4FD8, #3B70F2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>{s.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'JetBrains Mono, monospace' }}>{s.id} • {s.grade}</div>
              </div>
              <span style={{ padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 600, background: s.status === 'Active' ? 'rgba(16,185,129,0.12)' : 'rgba(245,158,11,0.12)', color: s.status === 'Active' ? '#10B981' : '#F59E0B' }}>
                {s.status}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div className="glass-card" variants={itemVariants}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Quick Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[
              { icon: Plus, label: 'Enroll Student', color: '#1B4FD8', path: '/dashboard/admin/students' },
              { icon: Bell, label: 'Post Notice', color: '#F59E0B', path: '/dashboard/admin/noticeboard' },
              { icon: FileText, label: 'Generate Report', color: '#10B981', path: '/dashboard/admin/logs' },
              { icon: Users, label: 'Manage Staff', color: '#8B5CF6', path: '/dashboard/admin/teachers' },
            ].map(({ icon: Icon, label, color, path }, i) => (
              <motion.button key={i} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
                onClick={() => router.push(path)}
                style={{ padding: '1.25rem', textAlign: 'center', background: `${color}10`, borderRadius: '14px', border: `1px solid ${color}22`, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <Icon size={24} color={color} />
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>{label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
