import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, AlertCircle, User, Mail, Lock, UserCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import SpaceBackground from '../components/Universe/SpaceBackground';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const { register, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    // Basic Validation
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      toast.error('Password too short');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    const renderToast = toast.loading('Creating your account...');
    
    try {
      const res = await register(name, email, password, role);
      if (!res.success) {
        setError(res.error || 'Failed to register. Please try again.');
        toast.error(res.error || 'Registration failed');
      } else {
        toast.success('Account created successfully!');
        navigate('/dashboard'); // Explicit redirect
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
      toast.dismiss(renderToast);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-6 bg-[#020617] text-slate-200 overflow-hidden font-sans">
      {/* Background Layer */}
      <SpaceBackground />
      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none z-0Ref" />

      {/* Main Signup Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="w-full max-w-[480px] relative z-10 glass-glow p-8 sm:p-10 shadow-2xl shadow-indigo-500/10"
      >
        <div className="flex flex-col items-center justify-center text-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="flex items-center justify-center w-16 h-16 bg-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.2)] rounded-2xl mb-6 text-indigo-400 border border-indigo-500/20"
          >
            <Sparkles size={28} />
          </motion.div>
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200 tracking-tight font-heading">
            Create Account
          </h2>
          <p className="mt-2 text-indigo-200/60 font-medium">
            Start your professional learning journey
          </p>
        </div>

        {error && (
          <motion.div 
             initial={{ opacity: 0, height: 0 }}
             animate={{ opacity: 1, height: 'auto' }}
             className="mt-6 p-3 text-sm text-rose-300 bg-rose-500/10 rounded-xl flex items-center border border-rose-500/20"
          >
            <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        <form className="space-y-6 mt-8" onSubmit={handleSubmit}>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2" htmlFor="name">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full pl-11 pr-4 py-3 bg-white/[0.04] border border-white/[0.06] rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all text-white placeholder:text-slate-600 outline-none"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2" htmlFor="email">Email address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full pl-11 pr-4 py-3 bg-white/[0.04] border border-white/[0.06] rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all text-white placeholder:text-slate-600 outline-none"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2" htmlFor="password">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    className="w-full pl-11 pr-4 py-3 bg-white/[0.04] border border-white/[0.06] rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all text-white placeholder:text-slate-600 outline-none"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2" htmlFor="confirmPassword">Confirm</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    className="w-full pl-11 pr-4 py-3 bg-white/[0.04] border border-white/[0.06] rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all text-white placeholder:text-slate-600 outline-none"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2" htmlFor="role">Account Type</label>
              <div className="relative">
                <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                <select
                  id="role"
                  className="w-full pl-11 pr-4 py-3 bg-white/[0.04] border border-white/[0.06] rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/30 transition-all text-white appearance-none cursor-pointer outline-none [&>option]:bg-slate-900"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="user">Student / Learner</option>
                  <option value="admin">Instructor / Admin</option>
                </select>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={!loading ? { scale: 1.02 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            disabled={loading}
            type="submit"
            className={`btn-glow w-full py-3.5 text-[15px] mt-2 block ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Processing...' : 'Create Account'}
          </motion.button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-400 font-medium border-t border-white/[0.04] pt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-400 font-bold hover:text-indigo-300 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.5)] transition-all">
            Sign in
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
