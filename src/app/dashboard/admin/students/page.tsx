'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, CheckCircle2, UserPlus, Search, Edit2, Trash2, X, Save } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function AdminStudentsPage() {
  const [isAdding, setIsAdding] = useState(false);
  
  const [students, setStudents] = useState([
    { id: 'STU-1001', name: 'Alex Johnson', grade: '10th', section: 'A', status: 'Active' },
    { id: 'STU-1002', name: 'Samantha Brooks', grade: '10th', section: 'B', status: 'Active' },
    { id: 'STU-1003', name: 'Michael Chen', grade: '9th', section: 'A', status: 'Pending' },
    { id: 'STU-1004', name: 'Emma Davis', grade: '11th', section: 'C', status: 'Active' },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', grade: '9th Grade', parentEmail: '' });
  
  // Edit State
  const [editingStudent, setEditingStudent] = useState<any>(null);

  const openEdit = (student: any) => {
    setEditingStudent({ ...student });
  };

  const handleUpdate = () => {
    if (!editingStudent.name) {
      toast.error('Student name cannot be empty');
      return;
    }
    setStudents(students.map(s => s.id === editingStudent.id ? editingStudent : s));
    toast.success(`${editingStudent.name}'s profile updated successfully!`);
    setEditingStudent(null);
  };

  const handleRegister = () => {
    if (!formData.name) {
      toast.error('Please enter a student name');
      return;
    }
    const newStudent = {
      id: `STU-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formData.name,
      grade: formData.grade.split(' ')[0], // e.g., '9th'
      section: ['A', 'B', 'C'][Math.floor(Math.random() * 3)],
      status: 'Active'
    };
    setStudents([...students, newStudent]);
    setFormData({ name: '', email: '', grade: '9th Grade', parentEmail: '' });
    setIsAdding(false);
    toast.success(`${newStudent.name} registered successfully!`);
  };

  const handleDelete = (id: string, name: string) => {
    setStudents(students.filter(s => s.id !== id));
    toast.success(`Student ${name} has been removed.`);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Users color="var(--primary)" /> Student Registry
        </h2>
        <motion.button 
          className="btn-primary" 
          style={{ width: 'auto', marginTop: 0, padding: '0.75rem 1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAdding(!isAdding)}
        >
          {isAdding ? 'Cancel' : <><Plus size={18}/> New Student</>}
        </motion.button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 'auto', marginBottom: '2rem' }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontWeight: 600 }}>
                <UserPlus size={20} color="var(--secondary)" /> Registration Form
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Full Name</label><input type="text" placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} /></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Email Address</label><input type="email" placeholder="john@school.edu" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} /></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Grade Level</label><select value={formData.grade} onChange={(e) => setFormData({...formData, grade: e.target.value})}><option>9th Grade</option><option>10th Grade</option><option>11th Grade</option><option>12th Grade</option></select></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Parent/Guardian Email</label><input type="email" placeholder="parent@email.com" value={formData.parentEmail} onChange={(e) => setFormData({...formData, parentEmail: e.target.value})} /></div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <motion.button onClick={handleRegister} className="btn-primary" style={{ flex: 1, maxWidth: '200px', background: '#10B981' }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  Register Student
                </motion.button>
                <button className="btn-secondary" onClick={() => setIsAdding(false)} style={{ flex: 1, maxWidth: '200px' }}>
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between' }}>
          <h3 style={{ fontWeight: 600 }}>Active Population</h3>
          <div style={{ position: 'relative' }}>
            <input type="text" placeholder="Search ID or Name" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ background: 'rgba(128,128,128,0.1)', border: '1px solid var(--surface-border)', padding: '0.5rem 1rem 0.5rem 2.5rem', borderRadius: '8px', color: 'var(--text-main)', outline: 'none' }} />
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '10px' }} />
          </div>
        </div>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(128,128,128,0.05)' }}>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 500, color: 'var(--text-muted)' }}>Student ID</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 500, color: 'var(--text-muted)' }}>Name</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 500, color: 'var(--text-muted)' }}>Grade</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 500, color: 'var(--text-muted)' }}>Status</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 500, color: 'var(--text-muted)', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student, i) => (
              <motion.tr 
                key={student.id}
                whileHover={{ backgroundColor: 'rgba(128,128,128,0.05)' }}
                style={{ borderBottom: '1px solid var(--surface-border)' }}
              >
                <td style={{ padding: '1rem 1.5rem', fontFamily: 'monospace', color: 'var(--primary)' }}>{student.id}</td>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{student.name}</td>
                <td style={{ padding: '1rem 1.5rem' }}>{student.grade} - {student.section}</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ 
                    display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
                    padding: '0.25rem 0.75rem', borderRadius: '30px', fontSize: '0.85rem', fontWeight: 500,
                    background: student.status === 'Active' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)',
                    color: student.status === 'Active' ? '#10B981' : '#F59E0B'
                  }}>
                    {student.status === 'Active' ? <CheckCircle2 size={14}/> : null} {student.status}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <motion.button onClick={() => openEdit(student)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} style={{ background: 'rgba(27,79,216,0.1)', border: 'none', padding: '8px', borderRadius: '8px', color: '#1B4FD8', cursor: 'pointer' }}>
                      <Edit2 size={16} />
                    </motion.button>
                    <motion.button onClick={() => handleDelete(student.id, student.name)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} style={{ background: 'rgba(239,68,68,0.1)', border: 'none', padding: '8px', borderRadius: '8px', color: '#EF4444', cursor: 'pointer' }}>
                      <Trash2 size={16} />
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No students found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Student Modal */}
      <AnimatePresence>
        {editingStudent && (
          <>
            <motion.div onClick={() => setEditingStudent(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200 }} />
            <motion.div initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }} exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} transition={{ type: 'spring', stiffness: 120 }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(500px, calc(100vw - 2rem))', maxHeight: '90vh', overflowY: 'auto', background: 'var(--surface)', borderRadius: '20px', zIndex: 201, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.3)' }}>
              <div style={{ background: '#1B4FD8', color: 'white', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Edit2 size={18} /> Edit Student Profile</span>
                <button onClick={() => setEditingStudent(null)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Full Name</label><input type="text" value={editingStudent.name} onChange={e => setEditingStudent({...editingStudent, name: e.target.value})} /></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Grade Level</label>
                    <select value={editingStudent.grade} onChange={e => setEditingStudent({...editingStudent, grade: e.target.value})}>
                      <option>9th</option><option>10th</option><option>11th</option><option>12th</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Section</label>
                    <select value={editingStudent.section} onChange={e => setEditingStudent({...editingStudent, section: e.target.value})}>
                      <option>A</option><option>B</option><option>C</option><option>D</option>
                    </select>
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Status</label>
                  <select value={editingStudent.status} onChange={e => setEditingStudent({...editingStudent, status: e.target.value})}>
                    <option>Active</option><option>Pending</option><option>Suspended</option>
                  </select>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <motion.button onClick={handleUpdate} className="btn-primary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} whileHover={{ scale: 1.02 }}>
                    <Save size={18} /> Save Changes
                  </motion.button>
                  <button onClick={() => setEditingStudent(null)} className="btn-secondary" style={{ flex: 1 }}>Cancel</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
