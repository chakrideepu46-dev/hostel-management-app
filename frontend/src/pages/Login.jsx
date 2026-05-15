import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Users, UserCog, Mail, Lock, ArrowRight, UserPlus, User } from 'lucide-react';

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState('resident'); // 'admin', 'staff', 'resident'
  const [identifier, setIdentifier] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const adminNumbers = ['9876543210', '1234567890'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isSignUp && role === 'admin' && !adminNumbers.includes(identifier)) {
      setErrorMsg("Access Denied: This number is not registered as an Admin.");
      return;
    }
    setErrorMsg('');
    navigate('/dashboard', { state: { role, identifier } });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 selection:bg-indigo-500 selection:text-white">
      <div className="bg-white w-full max-w-5xl rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col md:flex-row border border-slate-100/60 relative">
        
        {/* Left Side - Elegant Branding */}
        <div className="md:w-[45%] bg-[#0F172A] p-10 md:p-14 flex flex-col justify-between text-white relative overflow-hidden transition-all duration-700 ease-in-out">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheck size={36} className="text-indigo-400" />
              <h1 className="text-3xl font-extrabold tracking-tight text-white">HostelFlow</h1>
            </div>
            <p className="text-indigo-300/80 font-semibold text-xs tracking-[0.2em] uppercase mt-4">Premium Management</p>
          </div>
          
          <div className="relative z-10 mt-20 transition-all duration-500 transform">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-[1.15] text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
              {isSignUp ? "Begin your journey." : "Welcome back."}
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed max-w-sm font-light">
              {isSignUp 
                ? "Create an account to experience seamless property management and automated workflows." 
                : "Enter your credentials to access your personalized dashboard and real-time insights."}
            </p>
          </div>

          {/* Elegant Ambient Glows */}
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-indigo-600 rounded-full opacity-20 blur-[100px] transition-all duration-1000"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-violet-600 rounded-full opacity-20 blur-[100px] transition-all duration-1000"></div>
        </div>

        {/* Right Side - Form Container */}
        <div className="md:w-[55%] p-10 md:p-14 flex flex-col justify-center bg-white relative">
          
          {/* Header */}
          <div className="mb-8 transition-all duration-500">
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
              {isSignUp ? "Create an account" : "Sign in to your account"}
            </h2>
            <p className="text-slate-500 mt-2">
              {isSignUp ? "Already have an account? " : "Don't have an account? "}
              <button 
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-indigo-600 font-semibold hover:text-indigo-800 hover:underline transition-all"
              >
                {isSignUp ? "Sign in instead" : "Create one now"}
              </button>
            </p>
          </div>

          {/* Role Selector with elegant active state */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <button 
              type="button"
              onClick={() => setRole('resident')}
              className={`group flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 ease-out ${role === 'resident' ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 shadow-[0_4px_20px_rgba(79,70,229,0.15)] scale-[1.02]' : 'border-slate-100 bg-white text-slate-500 hover:border-indigo-200 hover:bg-slate-50'}`}
            >
              <Users size={24} className={`mb-2 transition-transform duration-300 ${role === 'resident' ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="text-xs font-bold tracking-wider uppercase">Resident</span>
            </button>
            <button 
              type="button"
              onClick={() => setRole('admin')}
              className={`group flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 ease-out ${role === 'admin' ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 shadow-[0_4px_20px_rgba(79,70,229,0.15)] scale-[1.02]' : 'border-slate-100 bg-white text-slate-500 hover:border-indigo-200 hover:bg-slate-50'}`}
            >
              <ShieldCheck size={24} className={`mb-2 transition-transform duration-300 ${role === 'admin' ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="text-xs font-bold tracking-wider uppercase">Admin</span>
            </button>
            <button 
              type="button"
              onClick={() => setRole('staff')}
              className={`group flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 ease-out ${role === 'staff' ? 'border-indigo-600 bg-indigo-50/50 text-indigo-700 shadow-[0_4px_20px_rgba(79,70,229,0.15)] scale-[1.02]' : 'border-slate-100 bg-white text-slate-500 hover:border-indigo-200 hover:bg-slate-50'}`}
            >
              <UserCog size={24} className={`mb-2 transition-transform duration-300 ${role === 'staff' ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="text-xs font-bold tracking-wider uppercase">Staff</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Smooth height transition wrapper for Sign Up fields */}
            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isSignUp ? 'max-h-24 opacity-100 mb-5' : 'max-h-0 opacity-0 mb-0'}`}>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <User size={18} />
                </div>
                <input 
                  type="text" 
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300"
                  placeholder="John Doe"
                  required={isSignUp}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email or Phone</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <Mail size={18} />
                </div>
                <input 
                  type="text" 
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300"
                  placeholder={role === 'resident' ? "Enter your ID or Email" : role === 'admin' ? "Admin Phone (e.g. 9876543210)" : "Enter work email"}
                  required
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-semibold text-slate-700">Password</label>
                {!isSignUp && (
                  <a href="#" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">Forgot password?</a>
                )}
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                  <Lock size={18} />
                </div>
                <input 
                  type="password" 
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {errorMsg && (
              <div className="text-rose-600 text-sm font-semibold text-center mt-2 bg-rose-50 py-2.5 rounded-lg border border-rose-100">
                {errorMsg}
              </div>
            )}

            <button 
              type="submit" 
              className="group w-full bg-[#0F172A] hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-slate-900/20 hover:shadow-indigo-600/30 hover:-translate-y-0.5 mt-8"
            >
              {isSignUp ? (
                <>
                  Create Account
                  <UserPlus size={20} className="transition-transform group-hover:scale-110" />
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
