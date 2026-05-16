'use client';
import { motion } from 'framer-motion';
import { BarChart2, Download, TrendingUp, Users, DollarSign, Activity, Calendar, Server } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner';

const revenueData = [
  { name: 'Sep', revenue: 1200000 },
  { name: 'Oct', revenue: 1500000 },
  { name: 'Nov', revenue: 1800000 },
  { name: 'Dec', revenue: 2100000 },
  { name: 'Jan', revenue: 2400000 },
  { name: 'Feb', revenue: 2200000 },
  { name: 'Mar', revenue: 2800000 },
];

const activityLogs = [
  { id: 'LOG-092', time: '10:45 AM', user: 'System Admin', action: 'Exported Financial Ledger (Q1)', type: 'system', status: 'Success' },
  { id: 'LOG-091', time: '09:30 AM', user: 'Mr. Adeyemi', action: 'Updated Mathematics Grades for JSS 2', type: 'academic', status: 'Success' },
  { id: 'LOG-090', time: '08:15 AM', user: 'System', action: 'Automated Database Backup Completed', type: 'system', status: 'Success' },
  { id: 'LOG-089', time: 'Yesterday', user: 'Parent (STU-1002)', action: 'Payment received via Bank Transfer', type: 'finance', status: 'Success' },
  { id: 'LOG-088', time: 'Yesterday', user: 'Mrs. Okuwobi', action: 'Failed login attempt (3x)', type: 'security', status: 'Warning' },
];

export default function AdminReportsPage() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="page-title" style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <BarChart2 color="var(--primary)" /> System Reports & Analytics
        </h2>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <motion.button onClick={() => toast.info('Filtering functionality coming soon!')}
            className="btn-secondary" 
            style={{ width: 'auto', padding: '0.75rem 1.25rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Calendar size={16}/> Filter by Term
          </motion.button>
          <motion.button onClick={() => toast.success('Analytics data exported successfully.')}
            className="btn-primary" 
            style={{ width: 'auto', marginTop: 0, padding: '0.75rem 1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Download size={18}/> Export Data
          </motion.button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        {[
          { label: 'Total Revenue YTD', value: '₦14.2M', icon: DollarSign, color: '#10B981', trend: '+12% vs last year' },
          { label: 'Active Students', value: '1,240', icon: Users, color: '#1B4FD8', trend: '+45 this term' },
          { label: 'Avg Attendance', value: '94.2%', icon: Activity, color: '#8B5CF6', trend: '+1.2% this month' },
          { label: 'System Uptime', value: '99.9%', icon: Server, color: '#F59E0B', trend: 'Last 30 days' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={i} className="glass-card stat-card" variants={itemVariants}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ background: `${stat.color}15`, padding: '0.75rem', borderRadius: '12px' }}>
                  <Icon size={24} color={stat.color} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: stat.color, background: `${stat.color}10`, padding: '4px 8px', borderRadius: '20px' }}>
                  {stat.trend}
                </span>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>{stat.value}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>{stat.label}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        {/* Revenue Chart */}
        <motion.div className="glass-card" variants={itemVariants} style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontWeight: 600 }}>
            <TrendingUp size={20} color="var(--primary)" /> Revenue Growth (Monthly)
          </h3>
          <div style={{ flex: 1, minHeight: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1B4FD8" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1B4FD8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--surface-border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} tickFormatter={(val) => `₦${val/1000000}M`} />
                <Tooltip 
                  contentStyle={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  formatter={(value: number) => [`₦${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#1B4FD8" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Activity Logs */}
        <motion.div className="glass-card" variants={itemVariants} style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)' }}>
            <h3 style={{ fontWeight: 600, margin: 0 }}>System Activity Log</h3>
          </div>
          <div style={{ overflowX: 'auto', flex: 1 }}>
            <table style={{ width: '100%', minWidth: '500px', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(128,128,128,0.05)' }}>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Time</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>User / Actor</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Event Action</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {activityLogs.map((log, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>{log.time}</td>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 500, fontSize: '0.9rem' }}>{log.user}</td>
                    <td style={{ padding: '1rem 1.5rem', fontSize: '0.9rem' }}>{log.action}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        display: 'inline-block', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600,
                        background: log.status === 'Success' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                        color: log.status === 'Success' ? '#10B981' : '#F59E0B'
                      }}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ padding: '1rem', borderTop: '1px solid var(--surface-border)', textAlign: 'center' }}>
            <button onClick={() => toast.info('Loading all historical logs...')} style={{ background: 'none', border: 'none', color: '#1B4FD8', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>View All Logs &rarr;</button>
          </div>
        </motion.div>
      </div>

    </motion.div>
  );
}
