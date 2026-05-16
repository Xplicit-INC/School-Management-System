'use client';
import { motion } from 'framer-motion';
import { Users, ClipboardList, FileEdit, CheckSquare } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function TeacherDashboard() {
  const [attendanceSaved, setAttendanceSaved] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const handleTakeAttendance = () => {
    setAttendanceSaved(true);
    toast.success('Attendance for Math 101 has been logged!');
    setTimeout(() => setAttendanceSaved(false), 3000);
  };

  const handleRecordResult = () => {
    toast.success('Academic result recorded and report generated!');
  };

  return (
    <motion.div className="role-teacher" variants={containerVariants} initial="hidden" animate="visible">
      <div className="stats-grid">
        <motion.div className="glass-card stat-card" variants={itemVariants} whileHover={{ y: -5 }}>
          <div className="stat-icon"><Users /></div>
          <div className="stat-value">142</div>
          <div className="stat-label">Total Students Assigned</div>
        </motion.div>
        
        <motion.div className="glass-card stat-card" variants={itemVariants} whileHover={{ y: -5 }}>
          <div className="stat-icon"><ClipboardList /></div>
          <div className="stat-value">8</div>
          <div className="stat-label">Pending Assignments</div>
        </motion.div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '2rem', marginTop: '2rem' }}>
        
        {/* Take Attendance Module */}
        <motion.div className="glass-card" variants={itemVariants}>
          <h3 style={{ marginBottom: '1.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckSquare size={20} color="var(--primary)" /> 
            Quick Attendance (Math 101)
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {['Alex Johnson', 'Samantha Brooks', 'Michael Chen'].map((student, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--surface-border)' }}>
                <span>{student}</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', color: '#10B981', borderColor: 'rgba(16,185,129,0.3)' }}>Present</button>
                  <button className="btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem', color: '#EF4444', borderColor: 'rgba(239,68,68,0.3)' }}>Absent</button>
                </div>
              </div>
            ))}
          </div>
          <motion.button 
            className="btn-primary" 
            style={{ marginTop: '1.5rem', background: attendanceSaved ? '#10B981' : 'var(--primary)' }}
            onClick={handleTakeAttendance}
            whileTap={{ scale: 0.95 }}
          >
            {attendanceSaved ? 'Attendance Logged!' : 'Save Attendance'}
          </motion.button>
        </motion.div>

        {/* Grade Management Module */}
        <motion.div className="glass-card" variants={itemVariants}>
          <h3 style={{ marginBottom: '1.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileEdit size={20} color="var(--accent)" /> 
            Grade Entry
          </h3>
          <div className="form-group">
            <label>Select Exam</label>
            <select>
              <option>Midterm - Math 101</option>
              <option>Final - Math 101</option>
            </select>
          </div>
          <div className="form-group">
            <label>Alex Johnson Score</label>
            <input type="number" placeholder="Enter marks out of 100" defaultValue="92" />
          </div>
          <motion.button className="btn-primary" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleRecordResult}>
            Record Result & Generate Report
          </motion.button>
        </motion.div>

      </div>
    </motion.div>
  );
}
