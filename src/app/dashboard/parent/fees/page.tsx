'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { CreditCard, CheckCircle2, Clock, AlertCircle, Download, Eye, X, FileText } from 'lucide-react';

const feeSchedule = [
  { id: 'INV-001', label: 'School Tuition — 2nd Term', amount: 45000, status: 'Paid', dueDate: 'Jan 15, 2026', paidDate: 'Jan 13, 2026', method: 'Bank Transfer' },
  { id: 'INV-002', label: 'School Bus Levy', amount: 12000, status: 'Pending', dueDate: 'Jun 1, 2026', paidDate: null, method: null },
  { id: 'INV-003', label: 'Library Development Levy', amount: 3500, status: 'Paid', dueDate: 'Jan 15, 2026', paidDate: 'Jan 13, 2026', method: 'Bank Transfer' },
  { id: 'INV-004', label: 'Uniform Fee', amount: 8000, status: 'Overdue', dueDate: 'May 1, 2026', paidDate: null, method: null },
  { id: 'INV-005', label: 'School Tuition — 3rd Term', amount: 45000, status: 'Pending', dueDate: 'Aug 20, 2026', paidDate: null, method: null },
  { id: 'INV-006', label: 'PTA Meeting Levy', amount: 2000, status: 'Paid', dueDate: 'Mar 10, 2026', paidDate: 'Mar 8, 2026', method: 'Card' },
];

const statusConfig: Record<string, { color: string; bg: string; icon: any; label: string }> = {
  Paid:    { color: '#10B981', bg: 'rgba(16,185,129,0.1)',  icon: CheckCircle2, label: 'Paid' },
  Pending: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)',  icon: Clock,        label: 'Pending' },
  Overdue: { color: '#EF4444', bg: 'rgba(239,68,68,0.1)',   icon: AlertCircle,  label: 'Overdue' },
};

export default function FeesPage() {
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState<typeof feeSchedule[0] | null>(null);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [paidIds, setPaidIds] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');

  const totalPaid    = feeSchedule.filter(f => f.status === 'Paid' || paidIds.includes(f.id)).reduce((acc, f) => acc + f.amount, 0);
  const totalOutstanding = feeSchedule.filter(f => (f.status === 'Pending' || f.status === 'Overdue') && !paidIds.includes(f.id)).reduce((acc, f) => acc + f.amount, 0);
  const overdue = feeSchedule.filter(f => f.status === 'Overdue' && !paidIds.includes(f.id));

  const handlePay = (fee: typeof feeSchedule[0]) => {
    setPayingId(fee.id);
    setTimeout(() => {
      setPaidIds(prev => [...prev, fee.id]);
      setPayingId(null);
    }, 2000);
  };

  const openReceipt = (fee: typeof feeSchedule[0]) => {
    setSelectedFee(fee);
    setReceiptOpen(true);
  };

  const filters = ['All', 'Paid', 'Pending', 'Overdue'];
  const filtered = feeSchedule.filter(f => {
    if (activeFilter === 'All') return true;
    const effectiveStatus = paidIds.includes(f.id) ? 'Paid' : f.status;
    return effectiveStatus === activeFilter;
  });

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>Fee Collection</h2>

      {/* Summary Banner */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: 'Total Paid',        value: `₦${totalPaid.toLocaleString()}`,        color: '#10B981', icon: CheckCircle2 },
          { label: 'Outstanding',       value: `₦${totalOutstanding.toLocaleString()}`, color: '#F59E0B', icon: Clock },
          { label: 'Overdue Items',     value: `${overdue.length} item${overdue.length !== 1 ? 's' : ''}`, color: '#EF4444', icon: AlertCircle },
        ].map(({ label, value, color, icon: Icon }, i) => (
          <motion.div key={i} className="glass-card" style={{ padding: '1.5rem', borderTop: `3px solid ${color}` }} whileHover={{ y: -4 }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <div style={{ background: `${color}15`, borderRadius: '12px', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <Icon size={22} color={color} />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{label}</div>
          </motion.div>
        ))}
      </div>

      {/* Overdue Warning Banner */}
      {overdue.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{ padding: '1rem 1.5rem', background: 'rgba(239,68,68,0.08)', border: '1.5px solid rgba(239,68,68,0.25)', borderRadius: '14px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <AlertCircle size={20} color="#EF4444" />
          <span style={{ color: '#EF4444', fontWeight: 600, fontSize: '0.9rem' }}>
            You have {overdue.length} overdue payment{overdue.length > 1 ? 's' : ''}. Please settle to avoid further penalties.
          </span>
        </motion.div>
      )}

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {filters.map(f => {
          const cfg = statusConfig[f];
          return (
            <motion.button key={f} onClick={() => setActiveFilter(f)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              style={{ padding: '0.5rem 1.25rem', borderRadius: '999px', border: `1.5px solid ${activeFilter === f ? (cfg?.color || '#1B4FD8') : 'var(--surface-border)'}`,
                background: activeFilter === f ? `${cfg?.color || '#1B4FD8'}15` : 'transparent',
                color: activeFilter === f ? (cfg?.color || '#1B4FD8') : 'var(--text-muted)',
                fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s' }}>
              {f}
            </motion.button>
          );
        })}
      </div>

      {/* Fee Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filtered.map((fee, i) => {
          const isPaid = fee.status === 'Paid' || paidIds.includes(fee.id);
          const isPaying = payingId === fee.id;
          const effectiveStatus = isPaid ? 'Paid' : fee.status;
          const cfg = statusConfig[effectiveStatus];
          const Icon = cfg.icon;

          return (
            <motion.div key={fee.id} layout
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="glass-card"
              style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap', borderLeft: `4px solid ${cfg.color}` }}>
              
              {/* Icon */}
              <div style={{ background: cfg.bg, borderRadius: '12px', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={22} color={cfg.color} />
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>{fee.label}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem', fontFamily: 'JetBrains Mono, monospace' }}>{fee.id}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {isPaid ? `✅ Paid on ${fee.paidDate} via ${fee.method}` : `Due: ${fee.dueDate}`}
                </div>
              </div>

              {/* Amount */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: isPaid ? '#10B981' : cfg.color }}>₦{fee.amount.toLocaleString()}</div>
                <span style={{ padding: '0.25rem 0.75rem', borderRadius: '999px', background: cfg.bg, color: cfg.color, fontSize: '0.78rem', fontWeight: 700 }}>
                  {effectiveStatus}
                </span>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                {isPaid ? (
                  <motion.button onClick={() => openReceipt(fee)} whileHover={{ scale: 1.05 }}
                    style={{ padding: '0.5rem 1rem', borderRadius: '8px', background: 'rgba(16,185,129,0.1)', border: 'none', color: '#10B981', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Eye size={14} /> Receipt
                  </motion.button>
                ) : (
                  <motion.button onClick={() => handlePay(fee)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    style={{ padding: '0.6rem 1.25rem', borderRadius: '10px', background: isPaying ? 'rgba(27,79,216,0.6)' : 'linear-gradient(135deg, #1B4FD8, #3B70F2)', border: 'none', color: 'white', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'all 0.3s' }}>
                    <CreditCard size={14} />
                    {isPaying ? 'Processing...' : 'Pay Now'}
                  </motion.button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Receipt Modal */}
      <AnimatePresence>
        {receiptOpen && selectedFee && (
          <>
            <motion.div onClick={() => setReceiptOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200 }} />
            <motion.div initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }} exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} transition={{ type: 'spring', stiffness: 120 }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(460px, calc(100vw - 2rem))', background: 'white', borderRadius: '20px', zIndex: 201, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.3)' }}>
              {/* Header */}
              <div style={{ background: 'linear-gradient(135deg, #1B4FD8, #3B70F2)', color: 'white', padding: '1.5rem', textAlign: 'center', position: 'relative' }}>
                <button onClick={() => setReceiptOpen(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.15)', border: 'none', color: 'white', borderRadius: '8px', padding: '4px 8px', cursor: 'pointer' }}><X size={16} /></button>
                <FileText size={36} color="white" style={{ margin: '0 auto 0.75rem' }} />
                <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>🏫 EduNexus Academy</div>
                <div style={{ opacity: 0.8, fontSize: '0.82rem' }}>12 Commerce Drive, Victoria Island, Lagos</div>
                <div style={{ marginTop: '0.75rem', background: 'rgba(255,255,255,0.12)', borderRadius: '8px', padding: '0.4rem 0.75rem', display: 'inline-block', fontSize: '0.85rem', fontWeight: 700 }}>
                  OFFICIAL PAYMENT RECEIPT
                </div>
              </div>
              {/* Body */}
              <div style={{ padding: '1.75rem', color: '#0F172A' }}>
                {[
                  ['Receipt No.',  selectedFee.id],
                  ['Student',      'Amara Obi'],
                  ['Grade',        'JSS 2A'],
                  ['Fee Type',     selectedFee.label],
                  ['Amount Paid',  `₦${selectedFee.amount.toLocaleString()}`],
                  ['Payment Date', selectedFee.paidDate || '—'],
                  ['Method',       selectedFee.method || '—'],
                  ['Status',       '✅ CONFIRMED'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #E2E8F0', fontSize: '0.88rem' }}>
                    <span style={{ color: '#64748B' }}>{k}</span>
                    <span style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <motion.button whileHover={{ scale: 1.02 }}
                    style={{ flex: 1, padding: '0.75rem', background: 'linear-gradient(135deg, #1B4FD8, #3B70F2)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                    <Download size={16} /> Download PDF
                  </motion.button>
                  <button onClick={() => setReceiptOpen(false)} className="btn-secondary">Close</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
