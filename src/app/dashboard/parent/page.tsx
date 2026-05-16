'use client';
import { motion } from 'framer-motion';
import { CreditCard, Bell, CheckCircle2, Clock, AlertTriangle, Download } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useState } from 'react';
import { toast } from 'sonner';

const feeItems = [
  { label: 'School Tuition', amount: 45000, status: 'Paid', date: 'Jan 15, 2026' },
  { label: 'School Bus Fee', amount: 12000, status: 'Pending', date: 'Due Jun 1' },
  { label: 'Library Levy', amount: 3500, status: 'Paid', date: 'Jan 15, 2026' },
  { label: 'Uniform Fee', amount: 8000, status: 'Overdue', date: 'Overdue since May 1' },
];

const performanceData = [
  { subject: 'Math', score: 88, average: 74 },
  { subject: 'English', score: 92, average: 79 },
  { subject: 'Science', score: 85, average: 71 },
  { subject: 'History', score: 78, average: 76 },
];

const statusStyles: Record<string, any> = {
  Paid: { bg: 'rgba(16,185,129,0.1)', color: '#10B981', icon: CheckCircle2 },
  Pending: { bg: 'rgba(245,158,11,0.1)', color: '#F59E0B', icon: Clock },
  Overdue: { bg: 'rgba(239,68,68,0.1)', color: '#EF4444', icon: AlertTriangle },
};

export default function ParentDashboard() {
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  const handlePay = () => {
    setPaying(true);
    toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
      loading: 'Processing payment...',
      success: () => {
        setPaying(false);
        setPaid(true);
        return 'Payment of ₦20,000 confirmed! Receipt sent to email.';
      },
      error: 'Payment failed. Please try again.',
    });
  };

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">

      {/* Today at a Glance */}
      <motion.div className="glass-card" variants={itemVariants} style={{ marginBottom: '2rem', background: 'linear-gradient(135deg, #1B4FD8 0%, #3B70F2 100%)', color: 'white', border: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ opacity: 0.75, fontSize: '0.85rem', marginBottom: '0.5rem' }}>Today at a Glance</div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>👦 Amara Obi • JSS 2A</h3>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}><CheckCircle2 size={16} /> ✅ Present Today</span>
              <span style={{ opacity: 0.8, fontSize: '0.9rem' }}>📚 Next: Mathematics • 10:00 AM</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', color: '#FCA5A5' }}>💳 ₦20,000 Outstanding</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>A-</div>
            <div style={{ opacity: 0.75, fontSize: '0.85rem' }}>Current Average</div>
          </div>
        </div>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>

        {/* Performance Chart */}
        <motion.div className="glass-card" variants={itemVariants}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Subject Performance vs Class Average</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={performanceData} barGap={6}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" />
              <XAxis dataKey="subject" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', borderRadius: '10px' }} />
              <Bar dataKey="score" name="Amara's Score" fill="#10B981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="average" name="Class Avg" fill="rgba(148,163,184,0.4)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Fee Summary */}
        <motion.div className="glass-card" variants={itemVariants} style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CreditCard size={18} color="#1B4FD8" /> Fee Ledger
            </h3>
            <span style={{ fontWeight: 700, color: '#EF4444' }}>₦20,000 outstanding</span>
          </div>
          {feeItems.map((fee, i) => {
            const style = statusStyles[fee.status];
            const Icon = style.icon;
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem', borderBottom: '1px solid var(--surface-border)' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{fee.label}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{fee.date}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontWeight: 700 }}>₦{fee.amount.toLocaleString()}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.3rem 0.75rem', borderRadius: '999px', background: style.bg, color: style.color, fontSize: '0.8rem', fontWeight: 600 }}>
                    <Icon size={12} /> {fee.status}
                  </span>
                </div>
              </div>
            );
          })}
          <div style={{ padding: '1.5rem' }}>
            <motion.button
              onClick={handlePay}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              style={{
                width: '100%', padding: '1rem', borderRadius: '12px', border: 'none', fontWeight: 700,
                fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                background: paid ? '#10B981' : paying ? 'rgba(27,79,216,0.7)' : 'linear-gradient(135deg, #1B4FD8, #3B70F2)',
                color: 'white', transition: 'all 0.3s',
              }}
            >
              {paid ? '✅ Payment Confirmed!' : paying ? '⏳ Processing...' : '💳 Pay Outstanding (₦20,000)'}
            </motion.button>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div className="glass-card" variants={itemVariants}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={18} color="#F59E0B" /> School Notifications
          </h3>
          {[
            { msg: 'Amara scored 88% in Math Midterm', time: '2h ago', icon: '📝', color: '#1B4FD8' },
            { msg: 'End-of-term exams start June 15th', time: 'Yesterday', icon: '📢', color: '#F59E0B' },
            { msg: 'Bus fee payment reminder — Due June 1', time: '2 days ago', icon: '💰', color: '#10B981' },
          ].map((n, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
              style={{ display: 'flex', gap: '0.75rem', padding: '0.9rem', borderRadius: '12px', marginBottom: '0.5rem', background: 'rgba(128,128,128,0.04)', border: '1px solid var(--surface-border)' }}>
              <div style={{ width: 36, height: 36, borderRadius: '10px', background: `${n.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>{n.icon}</div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{n.msg}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{n.time}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.div>
  );
}
