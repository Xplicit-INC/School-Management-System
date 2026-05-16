'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Lock, GraduationCap, Users, ClipboardCheck, TrendingUp, ChevronRight, Loader2 } from 'lucide-react';
import Logo from '../components/Logo';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const ROLES = [
  { key: 'ADMIN', label: 'Admin', color: '#1B4FD8', bg: 'rgba(27,79,216,0.1)' },
  { key: 'TEACHER', label: 'Teacher', color: '#10B981', bg: 'rgba(16,185,129,0.1)' },
  { key: 'STUDENT', label: 'Student', color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  { key: 'PARENT', label: 'Parent', color: '#8B5CF6', bg: 'rgba(139,92,246,0.1)' },
];

const STATS = [
  { icon: GraduationCap, label: 'Students Enrolled', value: '1,240', color: '#1B4FD8' },
  { icon: Users, label: 'Active Teachers', value: '48', color: '#10B981' },
  { icon: ClipboardCheck, label: 'Attendance Rate', value: '94.2%', color: '#F59E0B' },
  { icon: TrendingUp, label: 'Fee Collected', value: '₦2.3M', color: '#8B5CF6' },
];

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState('ADMIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [shake, setShake] = useState(false);
  const [step, setStep] = useState(1); // 1=Login, 2=MFA
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);

  const selectedRole = ROLES.find(r => r.key === role)!;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }
    setStep(2);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }

    // Auto-verify when all 6 digits are filled
    if (newOtp.every(d => d !== '')) {
      setIsVerifying(true);
      setTimeout(() => {
        router.push(`/dashboard/${role.toLowerCase()}`);
      }, 1500);
    }
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.every(d => d !== '')) {
      setIsVerifying(true);
      setTimeout(() => {
        router.push(`/dashboard/${role.toLowerCase()}`);
      }, 1500);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', overflow: 'hidden' }}>

      {/* LEFT PANEL — Animated Illustration */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{
          flex: 1,
          background: `linear-gradient(135deg, #0B1120 0%, #1B4FD8 50%, #0B1120 100%)`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '3rem',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="login-left-panel"
      >
        {/* Background image with overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('/SCHOOL.jpg')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.15,
        }} />
        {/* Animated mesh */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(11,17,32,0.9) 0%, rgba(27,79,216,0.6) 50%, rgba(11,17,32,0.9) 100%)',
        }} />

        <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 420 }}>
          {/* Logo */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 120 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}
          >
            <Logo width={48} height={48} />
            <span style={{ fontSize: '2rem', fontWeight: 400, color: 'white', fontFamily: 'var(--font-display)' }}>
              Skol<span style={{ color: '#F59E0B' }}>aris</span>
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ fontSize: '2.5rem', fontWeight: 700, color: 'white', marginBottom: '1rem', lineHeight: 1.2 }}
          >
            Africa&apos;s Premier School Management Platform
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '2.5rem', lineHeight: 1.7 }}
          >
            One platform for academic, administrative, and financial operations across your institution.
          </motion.p>

          {/* Floating Stat Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '16px',
                  padding: '1.25rem',
                }}
              >
                <div style={{ background: `${stat.color}22`, borderRadius: '10px', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
                  <stat.icon size={20} color={stat.color} />
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.55)', marginTop: '0.25rem' }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* RIGHT PANEL — Login Form */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{
          width: 480,
          background: '#F8FAFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '3rem',
          overflowY: 'auto',
        }}
        className="login-right-panel"
      >
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div key="step1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
              <div style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#0F172A' }}>Welcome back</h1>
                <p style={{ color: '#64748B', marginBottom: '2rem' }}>Sign in to your Skolaris account</p>
              </div>

              {/* Role Selector Tabs */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '2rem', background: '#EEF2FF', padding: '4px', borderRadius: '12px' }}>
                {ROLES.map(r => (
                  <button
                    key={r.key}
                    onClick={() => setRole(r.key)}
                    style={{
                      padding: '0.6rem 0.25rem',
                      borderRadius: '8px',
                      border: 'none',
                      fontWeight: 600,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      background: role === r.key ? r.color : 'transparent',
                      color: role === r.key ? 'white' : '#64748B',
                      boxShadow: role === r.key ? `0 2px 8px ${r.color}44` : 'none',
                    }}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <motion.form
                onSubmit={handleLogin}
                animate={shake ? { x: [-10, 10, -10, 10, 0] } : { x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="form-group">
                  <label>Email Address</label>
                  <div style={{ position: 'relative' }}>
                    <input type="email" placeholder="name@skolaris.ng" value={email} onChange={e => setEmail(e.target.value)} />
                    <User size={18} color="#94A3B8" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                  </div>
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <div style={{ position: 'relative' }}>
                    <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
                    <Lock size={18} color="#94A3B8" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: '0 8px 24px rgba(27,79,216,0.4)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    width: '100%', padding: '1rem', background: selectedRole.color,
                    color: 'white', border: 'none', borderRadius: '12px', fontSize: '1rem',
                    fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', gap: '0.5rem', transition: 'background 0.3s',
                  }}
                >
                  Continue as {selectedRole.label}
                  <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                    <ChevronRight size={20} />
                  </motion.span>
                </motion.button>

                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                  <a href="#" style={{ fontSize: '0.9rem', color: '#1B4FD8', textDecoration: 'none', fontWeight: 500 }}>Forgot password?</a>
                </div>
              </motion.form>
            </motion.div>
          ) : (
            <motion.div key="step2" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
              <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: '#1B4FD8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '2rem', fontWeight: 500 }}>
                ← Back
              </button>
              <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem', color: '#0F172A' }}>Two-Factor Auth</h1>
              <p style={{ color: '#64748B', marginBottom: '2.5rem' }}>Enter the 6-digit code from your authenticator app.</p>

              <form onSubmit={handleMfaSubmit}>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginBottom: '2rem' }}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleOtpChange(i, e.target.value)}
                      disabled={isVerifying}
                      style={{
                        width: 52, height: 60, textAlign: 'center', fontSize: '1.5rem', fontWeight: 700,
                        border: `2px solid ${digit ? (isVerifying ? '#E2E8F0' : selectedRole.color) : '#E2E8F0'}`,
                        borderRadius: '12px', background: digit ? (isVerifying ? '#F8FAFC' : `${selectedRole.color}10`) : 'white',
                        outline: 'none', transition: 'all 0.2s', color: '#0F172A',
                        fontFamily: 'JetBrains Mono, monospace',
                        opacity: isVerifying ? 0.6 : 1
                      }}
                    />
                  ))}
                </div>

                <AnimatePresence>
                  {isVerifying ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        style={{ display: 'flex' }}
                      >
                        <Loader2 size={32} color={selectedRole.color} />
                      </motion.div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>Verifying your identity...</p>
                    </motion.div>
                  ) : (
                    <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: '#64748B' }}>
                      Didn&apos;t receive code? <a href="#" style={{ color: '#1B4FD8', fontWeight: 500 }}>Resend</a>
                    </p>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
