import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, Mail, ShieldAlert, Sparkles } from 'lucide-react';
import { ADMIN_DEMO_CREDENTIALS } from '../../config/adminAuth';
import { useShowroom } from '../../context/ShowroomContext';

export default function AdminLogin() {
  const { adminUser, loginAdmin } = useShowroom();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (adminUser) {
    return <Navigate to={redirectTarget} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    const result = loginAdmin(email, password);
    if (result.ok) {
      navigate(redirectTarget, { replace: true });
    } else {
      setError(result.error || 'Invalid credentials.');
    }
  };

  const fillDemoCredentials = () => {
    setEmail(ADMIN_DEMO_CREDENTIALS.email);
    setPassword(ADMIN_DEMO_CREDENTIALS.password);
    setError('');
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08080A] px-4 py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,164,92,0.14),transparent_55%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3AD] transition hover:text-[#C9A45C]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Showroom</span>
        </Link>

        <div className="rounded-3xl border border-[#272730] bg-[#121216] p-7 shadow-2xl sm:p-9">
          {/* Crest */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A45C]/50 bg-[#08080A]">
              <svg
                viewBox="0 0 32 32"
                className="h-5 w-5 text-[#C9A45C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M16 4L27 25H5L16 4Z" />
                <path d="M11 19H21" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C9A45C]">
                Aurelia Atelier
              </p>
              <h1 className="font-[var(--font-display)] text-2xl font-medium text-[#F5F5F2]">
                Admin Portal
              </h1>
            </div>
          </div>

          {/* Demo Notice */}
          <div className="mt-6 rounded-2xl border border-[#C9A45C]/30 bg-[#C9A45C]/10 p-4">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" />
              <div className="text-xs leading-relaxed text-[#E2C785]">
                <p className="font-semibold uppercase tracking-[0.16em]">Demo Login Only</p>
                <p className="mt-1 text-[#A3A3AD]">
                  Client-side demo authentication using <code className="text-[#F5F5F2]">localStorage</code>.
                </p>
                <div className="mt-2.5 space-y-1 text-[11px] text-[#F5F5F2]">
                  <p>
                    Email: <span className="font-mono text-[#E2C785]">{ADMIN_DEMO_CREDENTIALS.email}</span>
                  </p>
                  <p>
                    Password: <span className="font-mono text-[#E2C785]">{ADMIN_DEMO_CREDENTIALS.password}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/50 bg-[#08080A]/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E2C785] transition hover:bg-[#C9A45C] hover:text-[#08080A]"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Fill Demo Credentials</span>
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A45C]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@aureliamotors.com"
                  className="w-full rounded-xl border border-[#272730] bg-[#08080A] py-3 pl-10 pr-4 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition focus:border-[#C9A45C]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A45C]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter demo password"
                  className="w-full rounded-xl border border-[#272730] bg-[#08080A] py-3 pl-10 pr-11 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition focus:border-[#C9A45C]"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#A3A3AD] hover:text-[#F5F5F2]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#C9A45C] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#08080A] transition hover:bg-[#E2C785]"
            >
              <KeyRound className="h-4 w-4" />
              <span>Sign In To Dashboard</span>
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
