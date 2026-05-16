'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { FileEdit, Save, Download, Settings2, Plus, Trash2, ChevronDown, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface Assessment {
  id: string;
  title: string;
  weight: number;
  maxScore: number;
}

export default function TeacherMarksPage() {
  const [saving, setSaving] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('Mathematics - JSS 2A');

  // Defined Grade Scale Thresholds
  const [gradeScale, setGradeScale] = useState([
    { grade: 'A1', min: 75, color: '#10B981', label: 'Excellent' },
    { grade: 'B2', min: 65, color: '#3B70F2', label: 'Very Good' },
    { grade: 'C4', min: 50, color: '#F59E0B', label: 'Credit' },
    { grade: 'F9', min: 0, color: '#EF4444', label: 'Fail' },
  ]);

  const students = ['Alex Johnson', 'Samantha Brooks', 'Michael Chen', 'Emma Davis'];
  
  const [scores, setScores] = useState<Record<string, Record<string, number>>>({
    'Alex Johnson': { '1': 28, '2': 18, '3': 85 },
    'Samantha Brooks': { '1': 22, '2': 15, '3': 70 },
    'Michael Chen': { '1': 30, '2': 20, '3': 95 },
    'Emma Davis': { '1': 15, '2': 10, '3': 50 },
  });

  const handleSave = () => {
    setSaving(true);
    toast.promise(new Promise(res => setTimeout(res, 2000)), {
      loading: 'Updating academic records...',
      success: 'Grades successfully published to students.',
      error: 'Failed to update records.',
    });
    setTimeout(() => setSaving(false), 2000);
  };

  const handleScoreChange = (student: string, assessmentId: string, value: string) => {
    const assessment = assessments.find(a => a.id === assessmentId);
    if (!assessment) return;

    const num = parseFloat(value) || 0;
    setScores(prev => ({
      ...prev,
      [student]: {
        ...prev[student],
        [assessmentId]: num > assessment.maxScore ? assessment.maxScore : num < 0 ? 0 : num
      }
    }));
  };

  const calculateTotalPercentage = (student: string) => {
    let totalObtained = 0;
    let totalPossible = 0;
    assessments.forEach(a => {
      totalObtained += scores[student][a.id] || 0;
      totalPossible += a.maxScore;
    });
    return Math.round((totalObtained / totalPossible) * 100);
  };

  const getGradeFromScale = (total: number) => {
    const sortedScale = [...gradeScale].sort((a, b) => b.min - a.min);
    const match = sortedScale.find(s => total >= s.min);
    return match || sortedScale[sortedScale.length - 1];
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {/* Header & Selectors */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            Grading Center
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Set grading thresholds and record test scores for your students.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <select 
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              style={{ appearance: 'none', background: 'white', border: '1px solid var(--surface-border)', borderRadius: '12px', padding: '0 2.5rem 0 1.25rem', height: '46px', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', outline: 'none' }}
            >
              <option>Mathematics - JSS 2A</option>
              <option>Mathematics - JSS 2B</option>
              <option>Further Maths - SSS 1</option>
            </select>
            <ChevronDown size={16} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }} />
          </div>
          <button className="btn-primary" style={{ width: 'auto', marginTop: 0, padding: '0.75rem 1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }} onClick={handleSave}>
            <Save size={18}/> {saving ? 'Saving...' : 'Publish Grades'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        {/* Main Entry Matrix */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)', background: 'rgba(128,128,128,0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem' }}>Score Registry</h3>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem', width: 'auto', marginTop: 0 }} onClick={() => toast.info('Export started...')}>
                <Download size={16} /> Export
              </button>
            </div>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(128,128,128,0.03)' }}>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-muted)', borderRight: '1px solid var(--surface-border)' }}>Student</th>
                  {assessments.map((a, i) => (
                    <th key={i} style={{ padding: '1rem', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', borderRight: '1px solid var(--surface-border)' }}>
                      {a.title} <br/><span style={{ fontSize: '0.75rem', opacity: 0.7 }}>Max: {a.maxScore}</span>
                    </th>
                  ))}
                  <th style={{ padding: '1rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary)', textAlign: 'center' }}>Total Score</th>
                  <th style={{ padding: '1rem', fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary)', textAlign: 'center' }}>Grade</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, i) => {
                  const total = calculateTotalPercentage(student);
                  const grade = getGradeFromScale(total);
                  return (
                    <tr key={i} style={{ borderBottom: '1px solid var(--surface-border)' }}>
                      <td style={{ padding: '1.25rem 1.5rem', fontWeight: 600, borderRight: '1px solid var(--surface-border)' }}>{student}</td>
                      {assessments.map((a, j) => (
                        <td key={j} style={{ padding: '0.5rem', borderRight: '1px solid var(--surface-border)' }}>
                          <input 
                            type="number" 
                            step="0.1"
                            value={scores[student][a.id] || ''}
                            onChange={(e) => handleScoreChange(student, a.id, e.target.value)}
                            style={{ 
                              width: '100%', padding: '0.75rem', background: 'rgba(128,128,128,0.05)', 
                              border: '2px solid transparent', borderRadius: '10px', color: 'var(--text-main)', 
                              textAlign: 'center', outline: 'none', transition: 'all 0.2s',
                              fontWeight: 700, fontSize: '1rem'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                            onBlur={(e) => e.target.style.borderColor = 'transparent'}
                          />
                        </td>
                      ))}
                      <td style={{ padding: '1rem', fontWeight: 800, textAlign: 'center', fontSize: '1.1rem' }}>
                        {total}%
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center' }}>
                        <span style={{ padding: '6px 14px', borderRadius: '20px', background: `${grade.color}15`, color: grade.color, fontSize: '0.9rem', fontWeight: 800 }}>
                          {grade.grade}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar: Grade Scale Management */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h4 style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Settings2 size={18} /> Class Grading Scale
              </h4>
              <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 700 }}>
                Reset Defaults
              </button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {gradeScale.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(128,128,128,0.05)', padding: '0.75rem', borderRadius: '12px' }}>
                  <div style={{ width: '36px', height: '36px', background: s.color, color: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.9rem' }}>
                    {s.grade}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>MIN SCORE (%)</div>
                    <input 
                      type="number" 
                      value={s.min} 
                      onChange={(e) => {
                        const newScale = [...gradeScale];
                        newScale[i].min = parseInt(e.target.value) || 0;
                        setGradeScale(newScale);
                      }}
                      style={{ border: 'none', background: 'transparent', fontWeight: 700, fontSize: '1rem', outline: 'none', width: '100%' }} 
                    />
                  </div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.6, fontWeight: 600 }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(27,79,216,0.05)', borderRadius: '12px', border: '1px solid rgba(27,79,216,0.1)' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                <Info size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                Changes here will immediately update the <strong>Projected Grade</strong> in the score registry.
              </p>
            </div>
          </div>

          <div className="glass-card" style={{ background: '#0F172A', color: 'white', border: 'none' }}>
            <h4 style={{ fontWeight: 700, marginBottom: '1rem' }}>Active Tests</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {assessments.map((a, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                  <span style={{ opacity: 0.7 }}>{a.title}</span>
                  <span style={{ fontWeight: 600 }}>Max: {a.maxScore}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

