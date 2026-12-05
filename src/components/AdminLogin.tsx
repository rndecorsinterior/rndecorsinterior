import React, { useState } from 'react';
import { ShieldCheck, ArrowLeft, Lock } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

export const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0E0B09] text-[#FAF8F5] flex flex-col items-center justify-center p-4 selection:bg-[#C49A58] selection:text-[#171310]">
      <div className="w-full max-w-md bg-[#171310] border border-[#3E322A] p-8 sm:p-10 shadow-2xl relative">
        {/* Hairline gold accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C49A58] to-transparent" />

        {/* Brand Header */}
        <div className="text-center pb-6 border-b border-[#3E322A]">
          <div className="flex justify-center mb-3">
            <BrandLogo size="md" inverted={true} />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0E0B09] border border-[#C49A58]/30 text-[10px] font-mono text-[#C49A58] uppercase tracking-widest font-bold mt-2">
            <Lock className="w-3 h-3" />
            <span>Administrator Portal</span>
          </div>
        </div>

        {/* Notice */}
        <p className="text-[11px] text-[#A49A8D] font-mono text-center mt-5 mb-6 leading-relaxed">
          Restricted access for authorised RN DECORS personnel only.
        </p>

        {submitted ? (
          <div className="p-4 bg-[#231A14] border border-[#C49A58]/50 text-center space-y-2 my-4">
            <ShieldCheck className="w-6 h-6 text-[#C49A58] mx-auto" />
            <p className="text-xs font-mono text-[#C49A58] font-bold">Authentication Request Received</p>
            <p className="text-[11px] text-[#C2B8AC]">Secure verification in progress.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-[11px] font-mono uppercase tracking-wider text-[#A49A8D] mb-1.5 font-bold"
              >
                Username
              </label>
              <input
                type="text"
                id="admin-username"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-[#0E0B09] border border-[#3E322A] focus:border-[#C49A58] text-[#FAF8F5] text-sm font-mono outline-hidden transition-colors"
                placeholder="Enter admin ID"
                aria-label="Administrator username"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-mono uppercase tracking-wider text-[#A49A8D] mb-1.5 font-bold"
              >
                Password
              </label>
              <input
                type="password"
                id="admin-password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-[#0E0B09] border border-[#3E322A] focus:border-[#C49A58] text-[#FAF8F5] text-sm font-mono outline-hidden transition-colors"
                placeholder="••••••••••••"
                aria-label="Administrator password"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#C49A58] hover:bg-[#B38844] text-[#171310] font-mono font-bold text-xs uppercase tracking-[0.2em] transition-colors mt-2 cursor-pointer shadow-lg"
            >
              Sign In
            </button>
          </form>
        )}

        {/* Back Link */}
        <div className="pt-6 mt-6 border-t border-[#3E322A] text-center">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A49A8D] hover:text-[#C49A58] uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to RN DECORS</span>
          </a>
        </div>
      </div>
    </div>
  );
};
