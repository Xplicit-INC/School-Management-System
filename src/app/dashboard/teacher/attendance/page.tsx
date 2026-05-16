'use client';
import { motion } from 'framer-motion';
import { ClipboardList, Calendar, CheckSquare, Search, Save, Filter } from 'lucide-react';
import { useState } from 'react';

type AttendanceStatus = 'present' | 'absent' | 'late' | 'none';

interface StudentState {
  id: string;
  name: string;
  status: AttendanceStatus;
}

export default function TeacherAttendancePage() {
  const [saving, setSaving] = useState(false);
  
  // State for mocked students
  const [students, setStudents] = useState<StudentState[]>([
    { id: 'STU-1001', name: 'Alex Johnson', status: 'none' },
    { id: 'STU-1002', name: 'Samantha Brooks', status: 'none' },
    { id: 'STU-1003', name: 'Michael Chen', status: 'none' },
    { id: 'STU-1004', name: 'Emma Davis', status: 'none' },
    { id: 'STU-1005', name: 'James Wilson', status: 'none' },
  ]);

  const handleStatusChange = (id: string, status: AttendanceStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const markAllPresent = () => {
    setStudents(prev => prev.map(s => ({ ...s, status: 'present' })));
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
    }, 1500);
  };

  const getStatusColor = (current: AttendanceStatus, target: AttendanceStatus) => {
    if (current !== target) return 'var(--surface-border)'; // unselected state
    if (target === 'present') return '#10B981'; // Green
    if (target === 'absent') return '#EF4444'; // Red
    if (target === 'late') return '#F59E0B'; // Yellow
    return 'var(--surface-border)';
  };

  const getStatusBg = (current: AttendanceStatus, target: AttendanceStatus) => {
    if (current !== target) return 'rgba(128,128,128,0.05)';
    if (target === 'present') return 'rgba(16,185,129,0.15)';
    if (target === 'absent') return 'rgba(239,68,68,0.15)';
    if (target === 'late') return 'rgba(245,158,11,0.15)';
    return 'rgba(128,128,128,0.05)';
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      
      {/* Top Action Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', gap: '1rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ClipboardList color="var(--primary)" /> Attendance Roster
        </h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <motion.button 
            className="btn-secondary" 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            onClick={markAllPresent}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <CheckSquare size={18} /> Mark All Present
          </motion.button>
          
          <motion.button 
            className="btn-primary" 
            style={{ width: 'auto', marginTop: 0, padding: '0.75rem 1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center', background: saving ? '#10B981' : 'var(--primary)' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
          >
            <Save size={18}/> {saving ? 'Log Saved!' : 'Submit Attendance'}
          </motion.button>
        </div>
      </div>

      {/* Control Panel (Filters) */}
      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16}/> Select Date</label>
          <input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Filter size={16}/> Select Course</label>
          <select>
            <option>Advanced Mathematics - 10th Grade</option>
            <option>Physics - 11th Grade</option>
          </select>
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Search size={16}/> Search Student</label>
          <input type="text" placeholder="ID or Name..." />
        </div>
      </div>

      {/* Main Roster List */}
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
          <thead>
            <tr style={{ background: 'rgba(128,128,128,0.05)' }}>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 500, color: 'var(--text-muted)' }}>Student Name</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 500, color: 'var(--text-muted)', textAlign: 'center' }}>Attendance Status (Present / Late / Absent)</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} style={{ borderBottom: '1px solid var(--surface-border)', transition: 'background 0.2s' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>
                  <div>{student.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{student.id}</div>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>
                   <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
                     
                     <motion.button
                       whileHover={{ scale: 1.05 }}
                       whileTap={{ scale: 0.95 }}
                       onClick={() => handleStatusChange(student.id, 'present')}
                       style={{
                         padding: '0.5rem 1.5rem',
                         borderRadius: '8px',
                         fontWeight: 600,
                         border: `2px solid ${getStatusColor(student.status, 'present')}`,
                         background: getStatusBg(student.status, 'present'),
                         color: student.status === 'present' ? '#10B981' : 'var(--text-muted)',
                         cursor: 'pointer',
                         transition: 'all 0.2s'
                       }}
                     >
                       Present
                     </motion.button>

                     <motion.button
                       whileHover={{ scale: 1.05 }}
                       whileTap={{ scale: 0.95 }}
                       onClick={() => handleStatusChange(student.id, 'late')}
                       style={{
                         padding: '0.5rem 1.5rem',
                         borderRadius: '8px',
                         fontWeight: 600,
                         border: `2px solid ${getStatusColor(student.status, 'late')}`,
                         background: getStatusBg(student.status, 'late'),
                         color: student.status === 'late' ? '#F59E0B' : 'var(--text-muted)',
                         cursor: 'pointer',
                         transition: 'all 0.2s'
                       }}
                     >
                       Late
                     </motion.button>

                     <motion.button
                       whileHover={{ scale: 1.05 }}
                       whileTap={{ scale: 0.95 }}
                       onClick={() => handleStatusChange(student.id, 'absent')}
                       style={{
                         padding: '0.5rem 1.5rem',
                         borderRadius: '8px',
                         fontWeight: 600,
                         border: `2px solid ${getStatusColor(student.status, 'absent')}`,
                         background: getStatusBg(student.status, 'absent'),
                         color: student.status === 'absent' ? '#EF4444' : 'var(--text-muted)',
                         cursor: 'pointer',
                         transition: 'all 0.2s'
                       }}
                     >
                       Absent
                     </motion.button>

                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
