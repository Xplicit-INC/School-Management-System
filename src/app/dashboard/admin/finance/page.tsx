'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { DollarSign, TrendingUp, AlertCircle, CheckCircle2, Clock, Download, Eye, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

const transactions = [
  { date: 'May 10, 2026', student: 'Amara Obi', type: 'Tuition', amount: 45000, method: 'Bank Transfer', status: 'Paid' },
  { date: 'May 8, 2026', student: 'Chukwuemeka Adeyemi', type: 'Bus Fee', amount: 12000, method: 'Card', status: 'Paid' },
  { date: 'May 5, 2026', student: 'Fatima Al-Hassan', type: 'Tuition', amount: 45000, method: 'Bank Transfer', status: 'Pending' },
  { date: 'Apr 30, 2026', student: 'Oluwaseun Bello', type: 'Uniform', amount: 8000, method: 'Cash', status: 'Overdue' },
  { date: 'Apr 28, 2026', student: 'Ngozi Eze', type: 'Library', amount: 3500, method: 'Card', status: 'Paid' },
];

const statusConfig: Record<string, any> = {
  Paid: { color: '#10B981', bg: 'rgba(16,185,129,0.1)', icon: CheckCircle2 },
  Pending: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', icon: Clock },
  Overdue: { color: '#EF4444', bg: 'rgba(239,68,68,0.1)', icon: AlertCircle },
};

const feeCategories = [
  { name: 'Tuition', collected: 1800000, target: 2400000, color: '#1B4FD8' },
  { name: 'Bus Fee', collected: 480000, target: 576000, color: '#10B981' },
  { name: 'Library Levy', collected: 168000, target: 168000, color: '#F59E0B' },
  { name: 'Uniform', collected: 320000, target: 384000, color: '#8B5CF6' },
];

export default function FinancePage() {
  const [txList, setTxList] = useState(transactions);
  const [receiptModal, setReceiptModal] = useState(false);
  const [selectedTx, setSelectedTx] = useState<typeof transactions[0] | null>(null);
  
  const [recordModal, setRecordModal] = useState(false);
  const [newTx, setNewTx] = useState({ student: '', type: 'Tuition', amount: '', method: 'Bank Transfer' });

  const handleRecord = () => {
    if (!newTx.student || !newTx.amount) {
      toast.error('Student and Amount are required.');
      return;
    }
    const created = {
      date: new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' }),
      student: newTx.student,
      type: newTx.type,
      amount: parseInt(newTx.amount) || 0,
      method: newTx.method,
      status: 'Paid'
    };
    setTxList([created, ...txList]);
    setRecordModal(false);
    setNewTx({ student: '', type: 'Tuition', amount: '', method: 'Bank Transfer' });
    toast.success('Payment recorded successfully!');
  };

  const totalCollected = feeCategories.reduce((acc, f) => acc + f.collected, 0);
  const totalTarget = feeCategories.reduce((acc, f) => acc + f.target, 0);
  const outstanding = totalTarget - totalCollected;

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="page-title">Finance Dashboard</h2>

      {/* Summary Cards */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        {[
          { label: 'Total Collected', value: `₦${(totalCollected / 1000000).toFixed(1)}M`, icon: TrendingUp, color: '#10B981' },
          { label: 'Outstanding', value: `₦${(outstanding / 1000).toFixed(0)}k`, icon: AlertCircle, color: '#F59E0B' },
          { label: 'Overdue', value: '₦8,000', icon: AlertCircle, color: '#EF4444' },
        ].map(({ label, value, icon: Icon, color }, i) => (
          <motion.div key={i} className="glass-card" style={{ padding: '1.5rem', borderTop: `3px solid ${color}` }} whileHover={{ y: -4 }}>
            <div style={{ background: `${color}15`, borderRadius: '12px', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <Icon size={22} color={color} />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{label}</div>
          </motion.div>
        ))}
      </div>

      {/* Fee Category Progress Bars */}
      <motion.div className="glass-card" style={{ marginBottom: '2rem' }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Collection Progress by Category</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '1.5rem' }}>
          {feeCategories.map((cat, i) => {
            const pct = Math.round((cat.collected / cat.target) * 100);
            return (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  <span style={{ fontWeight: 600 }}>{cat.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>₦{(cat.collected / 1000).toFixed(0)}k / ₦{(cat.target / 1000).toFixed(0)}k</span>
                </div>
                <div style={{ background: 'rgba(128,128,128,0.1)', borderRadius: '999px', height: 10, overflow: 'hidden' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1.2, delay: i * 0.15, ease: 'easeOut' }}
                    style={{ height: '100%', background: cat.color, borderRadius: '999px' }} />
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>{pct}% collected</div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Transactions Table */}
      <motion.div className="glass-card" style={{ padding: 0, overflow: 'hidden' }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontWeight: 700 }}>Recent Transactions</h3>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <motion.button onClick={() => setRecordModal(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', width: 'auto', marginTop: 0, padding: '0.6rem 1.2rem' }} whileHover={{ scale: 1.03 }}>
              <Plus size={15} /> Record Payment
            </motion.button>
            <motion.button onClick={() => toast.success('Transactions exported to CSV.')} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }} whileHover={{ scale: 1.03 }}>
              <Download size={15} /> Export CSV
            </motion.button>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
            <thead>
              <tr style={{ background: 'rgba(128,128,128,0.04)' }}>
                {['Date', 'Student', 'Fee Type', 'Amount', 'Method', 'Status', 'Receipt'].map(h => (
                  <th key={h} style={{ padding: '0.85rem 1.25rem', fontWeight: 500, color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {txList.map((tx, i) => {
                const cfg = statusConfig[tx.status];
                const Icon = cfg.icon;
                return (
                  <motion.tr key={i} whileHover={{ background: 'rgba(128,128,128,0.04)' }} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>{tx.date}</td>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 600, fontSize: '0.88rem' }}>{tx.student}</td>
                    <td style={{ padding: '1rem 1.25rem', fontSize: '0.88rem' }}>{tx.type}</td>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace', fontSize: '0.88rem' }}>₦{tx.amount.toLocaleString()}</td>
                    <td style={{ padding: '1rem 1.25rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>{tx.method}</td>
                    <td style={{ padding: '1rem 1.25rem' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.3rem 0.8rem', borderRadius: '999px', background: cfg.bg, color: cfg.color, fontSize: '0.8rem', fontWeight: 600 }}>
                        <Icon size={12} /> {tx.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.25rem' }}>
                      <motion.button onClick={() => { setSelectedTx(tx); setReceiptModal(true); }}
                        whileHover={{ scale: 1.05 }} style={{ background: 'rgba(27,79,216,0.08)', border: 'none', borderRadius: '6px', padding: '0.4rem 0.6rem', cursor: 'pointer', color: '#1B4FD8', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem' }}>
                        <Eye size={14} /> View
                      </motion.button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Receipt Preview Modal */}
      <AnimatePresence>
        {receiptModal && selectedTx && (
          <>
            <motion.div onClick={() => setReceiptModal(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200 }} />
            <motion.div initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }} exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} transition={{ type: 'spring', stiffness: 120 }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(480px, calc(100vw - 2rem))', maxHeight: '90vh', overflowY: 'auto', background: 'white', borderRadius: '20px', zIndex: 201, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.3)' }}>
              <div style={{ background: '#1B4FD8', color: 'white', padding: '1.5rem', textAlign: 'center', position: 'relative' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 700 }}>🏫 EduNexus School</div>
                <div style={{ opacity: 0.8, fontSize: '0.85rem' }}>Official Payment Receipt</div>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.05, fontSize: '5rem', fontWeight: 900, transform: 'rotate(-30deg)', color: 'white', pointerEvents: 'none' }}>PAID</div>
              </div>
              <div style={{ padding: '2rem', color: '#0F172A' }}>
                {[['Student', selectedTx.student], ['Fee Type', selectedTx.type], ['Amount', `₦${selectedTx.amount.toLocaleString()}`], ['Method', selectedTx.method], ['Date', selectedTx.date], ['Status', selectedTx.status]].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #E2E8F0', fontSize: '0.9rem' }}>
                    <span style={{ color: '#64748B' }}>{k}</span><span style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
                  <motion.button onClick={() => toast.success('Receipt download started.')} whileHover={{ scale: 1.02 }} style={{ flex: 1, padding: '0.75rem', background: '#1B4FD8', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 600, cursor: 'pointer' }}>
                    <Download size={16} style={{ display: 'inline', marginRight: '0.4rem' }} /> Download PDF
                  </motion.button>
                  <button onClick={() => setReceiptModal(false)} className="btn-secondary">Close</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Record Payment Modal */}
      <AnimatePresence>
        {recordModal && (
          <>
            <motion.div onClick={() => setRecordModal(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200 }} />
            <motion.div initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }} exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} transition={{ type: 'spring', stiffness: 120 }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(480px, calc(100vw - 2rem))', maxHeight: '90vh', overflowY: 'auto', background: 'var(--surface)', borderRadius: '20px', zIndex: 201, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.3)' }}>
              <div style={{ background: '#1B4FD8', color: 'white', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700 }}>Record New Payment</span>
                <button onClick={() => setRecordModal(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Student Name</label><input value={newTx.student} onChange={e => setNewTx({...newTx, student: e.target.value})} placeholder="e.g. Alex Johnson" /></div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Fee Type</label>
                  <select value={newTx.type} onChange={e => setNewTx({...newTx, type: e.target.value})}>
                    <option>Tuition</option><option>Bus Fee</option><option>Uniform</option><option>Library Levy</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Amount (₦)</label><input type="number" value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} placeholder="45000" /></div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Payment Method</label>
                  <select value={newTx.method} onChange={e => setNewTx({...newTx, method: e.target.value})}>
                    <option>Bank Transfer</option><option>Card</option><option>Cash</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <motion.button onClick={handleRecord} className="btn-primary" style={{ flex: 1, background: '#10B981' }} whileHover={{ scale: 1.02 }}>Save Record</motion.button>
                  <button onClick={() => setRecordModal(false)} className="btn-secondary" style={{ flex: 1 }}>Cancel</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
