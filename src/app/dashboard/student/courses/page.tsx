'use client';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

export default function MyCoursesPage() {
  return (
    <motion.div 
      className="glass-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}
    >
      <motion.div animate={{ rotate: 360 }} transition={{ ease: "linear", duration: 20, repeat: Infinity }}>
        <BookOpen size={64} color="var(--primary)" style={{ opacity: 0.5, marginBottom: '2rem' }} />
      </motion.div>
      <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>My Courses</h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '500px', lineHeight: '1.6' }}>
        Expanded analytics and course materials are managed here. Basic overview is available on the main Student dashboard.
      </p>
    </motion.div>
  );
}
