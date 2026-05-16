'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { Settings, Shield, Bell, User, School, LogOut, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const TIMEOUT_MINUTES = 30;
const WARNING_SECONDS = 60;

export default function SettingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('profile');
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [sessionWarning, setSessionWarning] = useState(false);
  const [countdown, setCountdown] = useState(WARNING_SECONDS);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(true);
  const [inAppNotifs, setInAppNotifs] = useState(true);
  const [lastActivity, setLastActivity] = useState(Date.now());

  // Reset activity timer
  const resetActivity = useCallback(() => {
    setLastActivity(Date.now());
    setSessionWarning(false);
    setCountdown(WARNING_SECONDS);
  }, []);

  // Inactivity tracking
  useEffect(() => {
    const events = ['mousemove', 'keypress', 'click', 'scroll'];
    events.forEach(e => window.addEventListener(e, resetActivity));
    return () => events.forEach(e => window.removeEventListener(e, resetActivity));
  }, [resetActivity]);

  useEffect(() => {
    const check = setInterval(() => {
      const idle = (Date.now() - lastActivity) / 1000;
      if (idle >= TIMEOUT_MINUTES * 60 - WARNING_SECONDS && !sessionWarning) {
        setSessionWarning(true);
      }
    }, 5000);
    return () => clearInterval(check);
  }, [lastActivity, sessionWarning]);

  useEffect(() => {
    if (!sessionWarning) return;
    if (countdown <= 0) { router.push('/'); return; }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [sessionWarning, countdown, router]);

  const tabs = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'school', label: 'School Branding', icon: School },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'security', label: 'Security & MFA', icon: Shield },
  ];

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <motion.button onClick={onChange} style={{ width: 48, height: 28, borderRadius: '999px', background: value ? '#1B4FD8' : 'rgba(128,128,128,0.2)', border: 'none', cursor: 'pointer', position: 'relative', flexShrink: 0 }}>
      <motion.div animate={{ x: value ? 22 : 2 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        style={{ width: 22, height: 22, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
    </motion.button>
  );

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>

      {/* Session Timeout Warning Modal */}
      <AnimatePresence>
        {sessionWarning && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 300 }} />
            <motion.div initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }} animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }} exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              style={{ position: 'fixed', top: '50%', left: '50%', width: 'min(400px, calc(100vw - 2rem))', background: 'var(--surface)', borderRadius: '20px', padding: '1.75rem', zIndex: 301, textAlign: 'center', boxShadow: '0 32px 80px rgba(0,0,0,0.3)' }}>
              <AlertCircle size={48} color="#EF4444" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.75rem' }}>Session Expiring Soon</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Your session is expiring in <strong style={{ color: '#EF4444', fontSize: '1.2rem' }}>{countdown}s</strong> due to inactivity. Click below to remain signed in.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <motion.button onClick={resetActivity} whileHover={{ scale: 1.02 }} style={{ flex: 1, padding: '0.9rem', background: '#1B4FD8', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}>
                  Stay Signed In
                </motion.button>
                <button onClick={() => router.push('/')} style={{ flex: 1, padding: '0.9rem', background: 'rgba(239,68,68,0.1)', color: '#EF4444', border: '1.5px solid rgba(239,68,68,0.3)', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}>
                  <LogOut size={16} style={{ display: 'inline', marginRight: '0.4rem' }} /> Sign Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <h2 className="page-title">Settings</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '1.5rem', alignItems: 'start' }} className="settings-grid">

        {/* Tab Sidebar */}
        <div className="glass-card settings-tabs-sidebar" style={{ padding: '0.75rem', height: 'fit-content' }}>
          {tabs.map(tab => (
            <motion.button key={tab.key} onClick={() => setActiveTab(tab.key)} whileHover={{ x: 3 }}
              style={{ width: '100%', padding: '0.9rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', background: activeTab === tab.key ? 'rgba(27,79,216,0.1)' : 'transparent', color: activeTab === tab.key ? '#1B4FD8' : 'var(--text-muted)', border: activeTab === tab.key ? '1.5px solid rgba(27,79,216,0.2)' : '1.5px solid transparent', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', marginBottom: '0.25rem', textAlign: 'left', transition: 'all 0.2s' }}>
              <tab.icon size={18} /> {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} className="glass-card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>

            {activeTab === 'profile' && (
              <div>
                <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Profile Information</h3>
                <div className="profile-form-grid">
                  <div className="form-group" style={{ marginBottom: 0 }}><label>First Name</label><input type="text" defaultValue="System" /></div>
                  <div className="form-group" style={{ marginBottom: 0 }}><label>Last Name</label><input type="text" defaultValue="Admin" /></div>
                  <div className="form-group" style={{ marginBottom: 0 }}><label>Email</label><input type="email" defaultValue="admin@edunexus.edu.ng" /></div>
                  <div className="form-group" style={{ marginBottom: 0 }}><label>Phone</label><input type="tel" defaultValue="+234 801 234 5678" /></div>
                  <div className="form-group" style={{ marginBottom: 0, gridColumn: 'span 2' }}><label>Role</label><input type="text" defaultValue="Administrator" disabled style={{ opacity: 0.6 }} /></div>
                </div>
                <motion.button onClick={() => toast.success('Profile information saved.')} className="btn-primary" style={{ width: 'auto', marginTop: '1.5rem', padding: '0.75rem 2rem' }} whileHover={{ scale: 1.02 }}>Save Changes</motion.button>
              </div>
            )}

            {activeTab === 'school' && (
              <div>
                <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>School Branding</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}><label>School Name</label><input type="text" defaultValue="EduNexus Academy" /></div>
                  <div className="form-group" style={{ marginBottom: 0 }}><label>School Address</label><input type="text" defaultValue="12 Commerce Drive, Victoria Island, Lagos" /></div>
                  <div className="form-group" style={{ marginBottom: 0 }}><label>Custom Domain</label><input type="text" defaultValue="edunexus.edu.ng" /></div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 500, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>School Logo</label>
                    <div style={{ border: '2px dashed var(--surface-border)', borderRadius: '12px', padding: '2rem', textAlign: 'center', cursor: 'pointer' }}>
                      <School size={32} color="var(--text-muted)" style={{ margin: '0 auto 0.75rem' }} />
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Click or drag to upload school logo</p>
                    </div>
                  </div>
                </div>
                <motion.button onClick={() => toast.success('School branding updated successfully.')} className="btn-primary" style={{ width: 'auto', marginTop: '1.5rem', padding: '0.75rem 2rem' }} whileHover={{ scale: 1.02 }}>Update Branding</motion.button>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Notification Preferences</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {[
                    { label: 'Email Notifications', desc: 'Receive updates via email', value: emailNotifs, toggle: () => setEmailNotifs(!emailNotifs) },
                    { label: 'SMS Notifications', desc: 'Receive alerts via SMS (charges may apply)', value: smsNotifs, toggle: () => setSmsNotifs(!smsNotifs) },
                    { label: 'In-App Notifications', desc: 'Show notification bell updates in the dashboard', value: inAppNotifs, toggle: () => setInAppNotifs(!inAppNotifs) },
                  ].map(({ label, desc, value, toggle }) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem', background: 'rgba(128,128,128,0.04)', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{label}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{desc}</div>
                      </div>
                      <Toggle value={value} onChange={toggle} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Security & Access</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ padding: '1.25rem', background: 'rgba(128,128,128,0.04)', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: 600 }}>Two-Factor Authentication (TOTP)</span>
                      <Toggle value={mfaEnabled} onChange={() => setMfaEnabled(!mfaEnabled)} />
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Protect your account with an authenticator app. Recommended for all Admin accounts.</p>
                    {mfaEnabled && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(27,79,216,0.08)', borderRadius: '8px', border: '1px solid rgba(27,79,216,0.2)', fontSize: '0.85rem', color: '#1B4FD8', fontWeight: 500 }}>
                        ✅ MFA is active. Your login is protected with a 6-digit TOTP code.
                      </motion.div>
                    )}
                  </div>
                  <div style={{ padding: '1.25rem', background: 'rgba(128,128,128,0.04)', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Session Timeout</div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Automatically sign out after period of inactivity. Currently set to <strong>30 minutes</strong>.</p>
                    <select style={{ padding: '0.6rem 1rem', borderRadius: '8px', border: '1.5px solid var(--surface-border)', background: 'rgba(241,245,249,0.8)', color: 'var(--text-main)', cursor: 'pointer' }}>
                      <option>15 minutes</option>
                      <option selected>30 minutes</option>
                      <option>60 minutes</option>
                    </select>
                    <motion.button onClick={() => setSessionWarning(true)} className="btn-secondary" style={{ marginLeft: '1rem', fontSize: '0.85rem' }}>Test Timeout Warning</motion.button>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Change Password</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <input type="password" placeholder="Current Password" />
                      <input type="password" placeholder="New Password" />
                      <input type="password" placeholder="Confirm New Password" />
                    </div>
                    <motion.button onClick={() => toast.success('Password updated successfully.')} className="btn-primary" style={{ width: 'auto', marginTop: '1rem', padding: '0.75rem 2rem' }} whileHover={{ scale: 1.02 }}>Update Password</motion.button>
                  </div>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
