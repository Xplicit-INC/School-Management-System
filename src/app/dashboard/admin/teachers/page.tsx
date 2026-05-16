'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Plus, CheckCircle2, UserPlus, Search, Edit2, Trash2, X, Save } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function AdminTeachersPage() {
  const [isAdding, setIsAdding] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [teachers, setTeachers] = useState([
    { id: 'TCH-2001', name: 'James Adeyemi', department: 'Mathematics', email: 'j.adeyemi@edunexus.edu', status: 'Active' },
    { id: 'TCH-2002', name: 'Sarah Okuwobi', department: 'Science', email: 's.okuwobi@edunexus.edu', status: 'Active' },
    { id: 'TCH-2003', name: 'David Smith', department: 'English', email: 'd.smith@edunexus.edu', status: 'On Leave' },
    { id: 'TCH-2004', name: 'Ngozi Eze', department: 'Social Studies', email: 'n.eze@edunexus.edu', status: 'Active' },
    { id: 'TCH-2005', name: 'Abdul Rahman', department: 'Physical Education', email: 'a.rahman@edunexus.edu', status: 'Active' },
  ]);

  const [formData, setFormData] = useState({ name: '', email: '', department: 'Mathematics', phone: '' });

  // Edit State
  const [editingTeacher, setEditingTeacher] = useState<any>(null);

  const openEdit = (teacher: any) => {
    setEditingTeacher({ ...teacher });
  };

  const handleUpdate = () => {
    if (!editingTeacher.name) {
      toast.error('Teacher name cannot be empty');
      return;
    }
    setTeachers(teachers.map(t => t.id === editingTeacher.id ? editingTeacher : t));
    toast.success(`${editingTeacher.name}'s profile updated successfully!`);
    setEditingTeacher(null);
  };

  const handleRegister = () => {
    if (!formData.name) {
      toast.error('Please enter a teacher name');
      return;
    }
    const newTeacher = {
      id: `TCH-${Math.floor(2000 + Math.random() * 8000)}`,
      name: formData.name,
      email: formData.email || `${formData.name.split(' ')[0].toLowerCase()}@edunexus.edu`,
      department: formData.department,
      status: 'Active'
    };
    setTeachers([...teachers, newTeacher]);
    setFormData({ name: '', email: '', department: 'Mathematics', phone: '' });
    setIsAdding(false);
    toast.success(`${newTeacher.name} has been added to the faculty.`);
  };

  const handleDelete = (id: string, name: string) => {
    setTeachers(teachers.filter(t => t.id !== id));
    toast.success(`${name} has been removed from the registry.`);
  };

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="page-title" style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <User color="var(--primary)" /> Manage Teachers
        </h2>
        <motion.button 
          className="btn-primary" 
          style={{ width: 'auto', marginTop: 0, padding: '0.75rem 1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setIsAdding(!isAdding)}
        >
          {isAdding ? 'Cancel' : <><Plus size={18}/> Add Teacher</>}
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
                <UserPlus size={20} color="var(--primary)" /> New Teacher Registration
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: '1.5rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Full Name</label><input type="text" placeholder="e.g. James Adeyemi" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} /></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Email Address</label><input type="email" placeholder="e.g. james@edunexus.edu" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} /></div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label>Department</label>
                  <select value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})}>
                    <option>Mathematics</option>
                    <option>Science</option>
                    <option>English</option>
                    <option>Social Studies</option>
                    <option>Physical Education</option>
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Phone Number</label><input type="tel" placeholder="+234 XXX XXXX" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} /></div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <motion.button onClick={handleRegister} className="btn-primary" style={{ flex: 1, maxWidth: '200px' }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  Register Teacher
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
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <h3 style={{ fontWeight: 600, margin: 0 }}>Faculty Registry</h3>
          <div style={{ position: 'relative', width: 'min(100%, 300px)' }}>
            <input 
              type="text" 
              placeholder="Search ID, Name or Dept" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', background: 'rgba(128,128,128,0.1)', border: '1px solid var(--surface-border)', padding: '0.6rem 1rem 0.6rem 2.5rem', borderRadius: '10px', color: 'var(--text-main)', outline: 'none' }} 
            />
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
          </div>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: '700px', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(128,128,128,0.05)' }}>
                <th style={{ padding: '1.25rem 1.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Teacher ID</th>
                <th style={{ padding: '1.25rem 1.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Name</th>
                <th style={{ padding: '1.25rem 1.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Department</th>
                <th style={{ padding: '1.25rem 1.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</th>
                <th style={{ padding: '1.25rem 1.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.map((teacher, i) => (
                <motion.tr 
                  key={teacher.id}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  whileHover={{ backgroundColor: 'rgba(128,128,128,0.03)' }}
                  style={{ borderBottom: '1px solid var(--surface-border)' }}
                >
                  <td style={{ padding: '1.25rem 1.5rem', fontFamily: 'JetBrains Mono, monospace', color: 'var(--primary)', fontSize: '0.9rem' }}>{teacher.id}</td>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <div style={{ fontWeight: 600 }}>{teacher.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{teacher.email}</div>
                  </td>
                  <td style={{ padding: '1.25rem 1.5rem', fontWeight: 500, color: 'var(--text-main)' }}>{teacher.department}</td>
                  <td style={{ padding: '1.25rem 1.5rem' }}>
                    <span style={{ 
                      display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                      padding: '0.35rem 0.85rem', borderRadius: '30px', fontSize: '0.8rem', fontWeight: 600,
                      background: teacher.status === 'Active' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)',
                      color: teacher.status === 'Active' ? '#10B981' : '#F59E0B'
                    }}>
                      {teacher.status === 'Active' && <CheckCircle2 size={14}/>} {teacher.status}
                    </span>
                  </td>
                  <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <motion.button onClick={() => openEdit(teacher)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} style={{ background: 'rgba(27,79,216,0.1)', border: 'none', padding: '8px', borderRadius: '8px', color: '#1B4FD8', cursor: 'pointer' }}>
                        <Edit2 size={16} />
                      </motion.button>
                      <motion.button onClick={() => handleDelete(teacher.id, teacher.name)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} style={{ background: 'rgba(239,68,68,0.1)', border: 'none', padding: '8px', borderRadius: '8px', color: '#EF4444', cursor: 'pointer' }}>
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {filteredTeachers.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No teachers found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Teacher Modal */}
      <AnimatePresence>
        {editingTeacher && (
          <>
            <motion.div onClick={() => setEditingTeacher(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200 }} />
            <motion.div initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }} exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} transition={{ type: 'spring', stiffness: 120 }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(500px, calc(100vw - 2rem))', maxHeight: '90vh', overflowY: 'auto', background: 'var(--surface)', borderRadius: '20px', zIndex: 201, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.3)' }}>
              <div style={{ background: '#1B4FD8', color: 'white', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Edit2 size={18} /> Edit Teacher Profile</span>
                <button onClick={() => setEditingTeacher(null)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Full Name</label><input type="text" value={editingTeacher.name} onChange={e => setEditingTeacher({...editingTeacher, name: e.target.value})} /></div>
                <div className="form-group" style={{ marginBottom: 0 }}><label>Email Address</label><input type="email" value={editingTeacher.email} onChange={e => setEditingTeacher({...editingTeacher, email: e.target.value})} /></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Department</label>
                    <select value={editingTeacher.department} onChange={e => setEditingTeacher({...editingTeacher, department: e.target.value})}>
                      <option>Mathematics</option><option>Science</option><option>English</option><option>Social Studies</option><option>Physical Education</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Status</label>
                    <select value={editingTeacher.status} onChange={e => setEditingTeacher({...editingTeacher, status: e.target.value})}>
                      <option>Active</option><option>On Leave</option><option>Suspended</option>
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <motion.button onClick={handleUpdate} className="btn-primary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} whileHover={{ scale: 1.02 }}>
                    <Save size={18} /> Save Changes
                  </motion.button>
                  <button onClick={() => setEditingTeacher(null)} className="btn-secondary" style={{ flex: 1 }}>Cancel</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
