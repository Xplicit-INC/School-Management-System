'use client';
import { motion } from 'framer-motion';
import { FileEdit, Save, Download } from 'lucide-react';
import { useState } from 'react';

export default function TeacherMarksPage() {
  const [saving, setSaving] = useState(false);

  // Stateful spreadsheet data
  const students = ['Alex Johnson', 'Samantha Brooks', 'Michael Chen', 'Emma Davis'];
  const exams = ['Midterm 1', 'Quiz 1', 'Assignment 1'];
  
  const [scores, setScores] = useState<Record<string, Record<string, number>>>({
    'Alex Johnson': { 'Midterm 1': 88, 'Quiz 1': 92, 'Assignment 1': 95 },
    'Samantha Brooks': { 'Midterm 1': 76, 'Quiz 1': 85, 'Assignment 1': 89 },
    'Michael Chen': { 'Midterm 1': 95, 'Quiz 1': 90, 'Assignment 1': 98 },
    'Emma Davis': { 'Midterm 1': 65, 'Quiz 1': 72, 'Assignment 1': 68 },
  });

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 2000);
  };

  const handleScoreChange = (student: string, exam: string, value: string) => {
    const num = parseInt(value) || 0;
    setScores(prev => ({
      ...prev,
      [student]: {
        ...prev[student],
        [exam]: num > 100 ? 100 : num < 0 ? 0 : num
      }
    }));
  };

  const calculateAverage = (student: string) => {
    const studentScores = scores[student];
    const total = Object.values(studentScores).reduce((acc, curr) => acc + curr, 0);
    return Math.round(total / exams.length);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return '#10B981'; // Green
    if (score >= 75) return '#F59E0B'; // Yellow
    return '#EF4444'; // Red
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <FileEdit color="var(--primary)" /> Marks Spreadsheet
        </h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Download size={18} /> Export
          </button>
          <motion.button 
            className="btn-primary" 
            style={{ width: 'auto', marginTop: 0, padding: '0.75rem 1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center', background: saving ? '#10B981' : 'var(--primary)' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
          >
            <Save size={18}/> {saving ? 'Saved Successfully!' : 'Save Matrix'}
          </motion.button>
        </div>
      </div>

      <div className="glass-card" style={{ padding: 0, overflowX: 'auto' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)', background: 'rgba(128,128,128,0.05)' }}>
          <h3 style={{ fontWeight: 600 }}>Course: Advanced Mathematics - 10th Grade</h3>
        </div>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
          <thead>
            <tr>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 500, color: 'var(--text-muted)', borderRight: '1px solid var(--surface-border)' }}>Student Name</th>
              {exams.map((exam, i) => (
                <th key={i} style={{ padding: '1rem', fontWeight: 500, color: 'var(--text-muted)', textAlign: 'center', borderRight: '1px solid var(--surface-border)' }}>
                  {exam} <br/><span style={{ fontSize: '0.8rem', opacity: 0.7 }}>/ 100</span>
                </th>
              ))}
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--primary)', textAlign: 'center' }}>Projected Average</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, i) => {
              const avg = calculateAverage(student);
              return (
              <tr key={i} style={{ borderBottom: '1px solid var(--surface-border)', transition: 'background 0.2s' }}>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 500, borderRight: '1px solid var(--surface-border)' }}>{student}</td>
                {exams.map((exam, j) => (
                  <td key={j} style={{ padding: '0.5rem', borderRight: '1px solid var(--surface-border)' }}>
                    <input 
                      type="number" 
                      value={scores[student][exam] || ''}
                      onChange={(e) => handleScoreChange(student, exam, e.target.value)}
                      style={{ 
                        width: '100%', padding: '0.75rem', background: 'rgba(128,128,128,0.05)', 
                        border: '1px solid transparent', borderRadius: '8px', color: 'var(--text-main)', 
                        textAlign: 'center', outline: 'none', transition: 'border 0.2s',
                        fontWeight: 600
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'transparent'}
                    />
                  </td>
                ))}
                <td style={{ padding: '1rem', fontWeight: 700, textAlign: 'center', color: getScoreColor(avg) }}>
                  {avg}%
                </td>
              </tr>
            )})}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
