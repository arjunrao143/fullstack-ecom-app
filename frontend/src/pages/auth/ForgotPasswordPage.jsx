import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Phone, ArrowLeft, RefreshCw, Check, Eye, EyeOff, Loader, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

// ─── Step 1: Request OTP ──────────────────────────────────────────────────────
const StepRequest = ({ onSuccess }) => {
  const [identifier, setIdentifier] = useState('');
  const [mode, setMode] = useState('email'); // 'email' | 'phone'
  const [loading, setLoading] = useState(false);

  const isEmail = mode === 'email';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier.trim()) { toast.error(`Please enter your ${isEmail ? 'email' : 'phone number'}`); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/forgot-password', { identifier: identifier.trim() });
      toast.success(data.message);
      onSuccess({ identifier: identifier.trim(), demoOtp: data.demo_otp, type: data.type });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Forgot Password?</h2>
        <p className="text-gray-500 text-sm mt-1">Enter your email or phone number to receive a reset OTP.</p>
      </div>

      {/* Toggle */}
      <div className="flex bg-gray-100 rounded-xl p-1">
        <button onClick={() => { setMode('email'); setIdentifier(''); }}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'email' ? 'bg-white shadow text-primary-700' : 'text-gray-500 hover:text-gray-700'}`}>
          <Mail className="w-4 h-4" /><span>Email</span>
        </button>
        <button onClick={() => { setMode('phone'); setIdentifier(''); }}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'phone' ? 'bg-white shadow text-primary-700' : 'text-gray-500 hover:text-gray-700'}`}>
          <Phone className="w-4 h-4" /><span>Phone</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">
            {isEmail ? 'Email Address' : 'Phone Number'}
          </label>
          <input
            type={isEmail ? 'email' : 'tel'}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder={isEmail ? 'you@example.com' : '+91 98765 43210'}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
          />
        </div>
        <button type="submit" disabled={loading}
          className="w-full flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-semibold text-sm transition-all hover:shadow-md disabled:opacity-60">
          {loading ? <Loader className="w-4 h-4 animate-spin" /> : null}
          <span>{loading ? 'Sending OTP...' : 'Send OTP'}</span>
        </button>
      </form>
    </div>
  );
};

// ─── Step 2: Verify OTP ───────────────────────────────────────────────────────
const StepVerify = ({ identifier, demoOtp, type, onSuccess, onBack }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [newDemoOtp, setNewDemoOtp] = useState(demoOtp);
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const handleInput = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setOtp(pasted.split(''));
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpStr = otp.join('');
    if (otpStr.length < 6) { toast.error('Please enter the complete 6-digit OTP'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/verify-otp', { identifier, otp: otpStr });
      toast.success('OTP verified!');
      onSuccess(data.resetToken);
    } catch (err) {
      toast.error(err.response?.data?.message || 'OTP verification failed');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      const { data } = await api.post('/auth/forgot-password', { identifier });
      setNewDemoOtp(data.demo_otp);
      setTimeLeft(600);
      setOtp(['', '', '', '', '', '']);
      toast.success('New OTP sent!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <button onClick={onBack} className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
          <ArrowLeft className="w-4 h-4" /><span>Back</span>
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Enter OTP</h2>
        <p className="text-gray-500 text-sm mt-1">
          We sent a 6-digit code to your {type === 'email' ? 'email' : 'phone'}{' '}
          <span className="font-medium text-gray-700">{identifier}</span>
        </p>
      </div>

      {/* Demo OTP banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center space-x-2">
        <span className="text-amber-600 text-lg">🔑</span>
        <div>
          <p className="text-xs font-semibold text-amber-700">Demo Mode — Your OTP</p>
          <p className="text-2xl font-bold text-amber-800 tracking-widest">{newDemoOtp}</p>
        </div>
      </div>

      {/* OTP boxes */}
      <div className="flex space-x-2 justify-center" onPaste={handlePaste}>
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputRefs.current[i] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleInput(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className={`w-12 h-14 text-center text-xl font-bold rounded-xl border-2 outline-none transition-all
              ${digit ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 focus:border-primary-400'}`}
          />
        ))}
      </div>

      {/* Timer */}
      <div className="text-center">
        {timeLeft > 0 ? (
          <p className="text-sm text-gray-500">OTP expires in <span className="font-semibold text-gray-700">{formatTime(timeLeft)}</span></p>
        ) : (
          <p className="text-sm text-red-500 font-medium">OTP expired</p>
        )}
      </div>

      <button onClick={handleVerify} disabled={loading || otp.join('').length < 6}
        className="w-full flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-semibold text-sm transition-all hover:shadow-md disabled:opacity-60">
        {loading ? <Loader className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
        <span>{loading ? 'Verifying...' : 'Verify OTP'}</span>
      </button>

      <button onClick={handleResend} disabled={resending || timeLeft > 540}
        className="w-full flex items-center justify-center space-x-2 text-sm text-primary-600 hover:text-primary-700 disabled:opacity-40 disabled:cursor-not-allowed">
        <RefreshCw className={`w-4 h-4 ${resending ? 'animate-spin' : ''}`} />
        <span>{resending ? 'Resending...' : 'Resend OTP'}</span>
      </button>
    </div>
  );
};

// ─── Step 3: New Password ─────────────────────────────────────────────────────
const StepReset = ({ resetToken, onSuccess }) => {
  const [form, setForm] = useState({ newPassword: '', confirmPassword: '' });
  const [show, setShow] = useState({ new: false, confirm: false });
  const [loading, setLoading] = useState(false);

  const strength = (() => {
    const p = form.newPassword;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[!@#$%^&*]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength] || 'Strong';
  const strengthColor = strength <= 1 ? 'bg-red-500' : strength === 2 ? 'bg-yellow-500' : strength === 3 ? 'bg-blue-500' : 'bg-green-500';

  const handleReset = async () => {
    if (!form.newPassword) { toast.error('Please enter a new password'); return; }
    if (form.newPassword.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    if (form.newPassword !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/reset-password', { resetToken, newPassword: form.newPassword });
      toast.success(data.message);
      onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Set New Password</h2>
        <p className="text-gray-500 text-sm mt-1">Choose a strong password for your account.</p>
      </div>

      <div className="space-y-4">
        {/* New Password */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">New Password</label>
          <div className="relative">
            <input
              type={show.new ? 'text' : 'password'}
              value={form.newPassword}
              onChange={(e) => setForm((prev) => ({ ...prev, newPassword: e.target.value }))}
              placeholder="••••••••"
              className="w-full px-4 py-3 pr-10 rounded-xl border border-gray-200 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
            <button
              type="button"
              onClick={() => setShow((prev) => ({ ...prev, new: !prev.new }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {show.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {form.newPassword && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Password strength</span>
              <span className={`font-semibold ${strength <= 1 ? 'text-red-500' : strength === 2 ? 'text-yellow-500' : strength === 3 ? 'text-blue-500' : 'text-green-600'}`}>{strengthLabel}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div className={`h-1.5 rounded-full transition-all duration-300 ${strengthColor}`} style={{ width: `${(strength / 4) * 100}%` }} />
            </div>
            <div className="grid grid-cols-2 gap-1 mt-2">
              {[
                { ok: form.newPassword.length >= 6, label: '6+ characters' },
                { ok: /[A-Z]/.test(form.newPassword), label: 'Uppercase letter' },
                { ok: /[0-9]/.test(form.newPassword), label: 'Number' },
                { ok: /[!@#$%^&*]/.test(form.newPassword), label: 'Special character' },
              ].map(({ ok, label }) => (
                <div key={label} className={`flex items-center space-x-1 text-xs ${ok ? 'text-green-600' : 'text-gray-400'}`}>
                  <Check className={`w-3 h-3 ${ok ? 'opacity-100' : 'opacity-30'}`} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Confirm Password */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1 uppercase tracking-wide">Confirm New Password</label>
          <div className="relative">
            <input
              type={show.confirm ? 'text' : 'password'}
              value={form.confirmPassword}
              onChange={(e) => setForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
              placeholder="••••••••"
              className="w-full px-4 py-3 pr-10 rounded-xl border border-gray-200 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
            />
            <button
              type="button"
              onClick={() => setShow((prev) => ({ ...prev, confirm: !prev.confirm }))}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {show.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {form.confirmPassword && form.newPassword !== form.confirmPassword && (
          <p className="text-xs text-red-500">Passwords do not match</p>
        )}
        {form.confirmPassword && form.newPassword === form.confirmPassword && (
          <p className="text-xs text-green-600 flex items-center space-x-1"><Check className="w-3 h-3" /><span>Passwords match</span></p>
        )}
      </div>

      <button onClick={handleReset} disabled={loading}
        className="w-full flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-semibold text-sm transition-all hover:shadow-md disabled:opacity-60">
        {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
        <span>{loading ? 'Resetting...' : 'Reset Password'}</span>
      </button>
    </div>
  );
};

// ─── Step 4: Success ──────────────────────────────────────────────────────────
const StepSuccess = () => (
  <div className="text-center space-y-4 py-4">
    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
      <Check className="w-10 h-10 text-green-600" />
    </div>
    <h2 className="text-2xl font-bold text-gray-900">Password Reset!</h2>
    <p className="text-gray-500 text-sm">Your password has been reset successfully. You can now log in with your new password.</p>
    <Link to="/login"
      className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl font-semibold text-sm transition-all hover:shadow-md mt-4">
      <span>Go to Login</span>
    </Link>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
export const ForgotPasswordPage = () => {
  const [step, setStep] = useState(1); // 1 | 2 | 3 | 4
  const [state, setState] = useState({ identifier: '', demoOtp: '', type: 'email', resetToken: '' });
  const navigate = useNavigate();

  const steps = [
    { n: 1, label: 'Request' },
    { n: 2, label: 'Verify OTP' },
    { n: 3, label: 'New Password' },
  ];

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-primary-50 to-gray-50 py-12 px-4">
      <div className="max-w-md w-full">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold text-primary-600">🛍️ ShopHub</Link>
          <p className="text-gray-400 text-xs mt-1">Account Recovery</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Progress steps */}
          {step < 4 && (
            <div className="flex items-center mb-8">
              {steps.map((s, i) => (
                <div key={s.n} className="flex items-center flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all
                    ${step > s.n ? 'bg-green-500 text-white' : step === s.n ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {step > s.n ? <Check className="w-4 h-4" /> : s.n}
                  </div>
                  <div className="ml-1.5 flex-1">
                    <p className={`text-xs font-medium ${step >= s.n ? 'text-gray-700' : 'text-gray-400'}`}>{s.label}</p>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`h-0.5 flex-1 mx-2 rounded ${step > s.n ? 'bg-green-400' : 'bg-gray-200'}`} />
                  )}
                </div>
              ))}
            </div>
          )}

          {step === 1 && (
            <StepRequest onSuccess={({ identifier, demoOtp, type }) => {
              setState({ ...state, identifier, demoOtp, type });
              setStep(2);
            }} />
          )}
          {step === 2 && (
            <StepVerify
              identifier={state.identifier}
              demoOtp={state.demoOtp}
              type={state.type}
              onSuccess={(resetToken) => { setState({ ...state, resetToken }); setStep(3); }}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <StepReset resetToken={state.resetToken} onSuccess={() => setStep(4)} />
          )}
          {step === 4 && <StepSuccess />}
        </div>

        {step < 4 && (
          <p className="text-center text-sm text-gray-500 mt-6">
            Remember your password?{' '}
            <Link to="/login" className="text-primary-600 hover:underline font-semibold">Sign in</Link>
          </p>
        )}
      </div>
    </div>
  );
};
