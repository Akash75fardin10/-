import React, { useState } from 'react';
import { Lock, Mail, ShieldAlert, X } from 'lucide-react';
import { Language } from '../types';

interface AdminLoginModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
  onLoginSuccess: () => void;
}

const ADMIN_EMAIL = 'gavbzhhsbkajol@gmail.com';
const ADMIN_PASS = 'Admin123';

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  open,
  lang,
  onClose,
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  if (!open) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === ADMIN_EMAIL && password === ADMIN_PASS) {
      setError(false);
      onLoginSuccess();
      onClose();
    } else {
      setError(true);
    }
  };

  const handleFillDemo = () => {
    setEmail(ADMIN_EMAIL);
    setPassword(ADMIN_PASS);
    setError(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-inverse-surface/60 animate-backdrop-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Admin Login"
        className="w-full max-w-md rounded-[12px] border border-light-outline-variant bg-light-surface-container-lowest shadow-2xl overflow-hidden flex flex-col animate-modal-enter"
      >
        <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-[6px] bg-light-primary text-light-on-primary inline-flex items-center justify-center">
              <Lock className="w-4 h-4" strokeWidth={2.2} />
            </span>
            <h2 className="font-headline font-bold text-[18px] text-light-on-surface">
              {lang === 'bn' ? 'অ্যাডমিন প্যানেল লগইন' : 'Admin Panel Login'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-[6px] border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleLogin} className="p-6 flex flex-col gap-4">
          <p className="font-body text-[13px] text-light-on-surface-variant">
            {lang === 'bn'
              ? 'ভোল্টবাজার অ্যাডমিন ড্যাশবোর্ডে প্রবেশ করতে আপনার ক্রেডেনশিয়াল দিন।'
              : 'Enter your credentials to access the VoltBazar Admin Dashboard.'}
          </p>

          <div className="flex flex-col gap-1.5">
            <label className="font-body text-[12px] font-semibold text-light-on-surface">
              {lang === 'bn' ? 'অ্যাডমিন ইমেইল' : 'Admin Email'}
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3 w-4 h-4 text-light-on-surface-variant" strokeWidth={1.8} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="gavbzhhsbkajol@gmail.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-[6px] border border-light-outline-variant bg-light-surface font-mono text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-body text-[12px] font-semibold text-light-on-surface">
              {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3 w-4 h-4 text-light-on-surface-variant" strokeWidth={1.8} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin123"
                className="w-full pl-9 pr-3 py-2.5 rounded-[6px] border border-light-outline-variant bg-light-surface font-mono text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-[6px] border border-light-error bg-light-error-container/30 px-3 py-2 flex items-center gap-2 text-light-error font-body text-[12px]">
              <ShieldAlert className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span>
                {lang === 'bn'
                  ? 'ভুল ইমেইল বা পাসওয়ার্ড। প্রদত্ত সঠিক তথ্য দিন।'
                  : 'Invalid credentials. Please use the provided access account.'}
              </span>
            </div>
          )}

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="submit"
              className="w-full py-3 rounded-[6px] bg-light-primary text-light-on-primary hover:bg-light-primary-container font-body text-[14px] font-semibold transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'ড্যাশবোর্ডে প্রবেশ করুন' : 'Sign In to Dashboard'}
            </button>

            <button
              type="button"
              onClick={handleFillDemo}
              className="w-full py-2 rounded-[6px] border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary font-body text-[12px] font-semibold transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'অ্যাডমিন ক্রেডেনশিয়াল অটো-ফিল করুন' : 'Auto-fill Provided Credentials'}
            </button>
          </div>

          <div className="pt-2 border-t border-light-outline-variant text-center">
            <span className="font-mono text-[11px] text-light-on-surface-variant">
              Email: gavbzhhsbkajol@gmail.com | Pass: Admin123
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};
