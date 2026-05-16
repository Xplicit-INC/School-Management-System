'use client';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

export default function TeacherTimetablePage() {
  return (
    <motion.div className="glass-card" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <motion.div animate={{ rotate: 360 }} transition={{ ease: "linear", duration: 20, repeat: Infinity }}><Calendar size={64} color="var(--primary)" style={{ opacity: 0.5, marginBottom: '2rem' }} /></motion.div>
      <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Instructional Timetable</h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '500px' }}>Dedicated view for scheduling classes.</p>
    </motion.div>
  );
}
