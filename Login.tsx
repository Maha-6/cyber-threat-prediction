import React from 'react';
import { Shield, Globe, Zap, Mail, User } from 'lucide-react';
import { loginMock } from '../lib/auth';
import { motion } from 'motion/react';

export function Login() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [email, setEmail] = React.useState('');
  const [name, setName] = React.useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) {
      setError("Credentials required for uplink.");
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      await loginMock(email, name);
      // App.tsx handles the state update via effect or we could refresh
      window.location.reload(); 
    } catch (err) {
      setError("Uplink failed. Connection refused.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cyber-bg flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 cyber-grid opacity-10" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-accent/5 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-danger/5 rounded-full blur-[100px] animate-pulse delay-700" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-cyber-card border border-cyber-border rounded-2xl p-8 relative z-10 shadow-2xl"
      >
        <form onSubmit={handleLogin} className="flex flex-col items-center text-center space-y-6">
          <div className="w-16 h-16 bg-cyber-accent rounded-2xl flex items-center justify-center text-black shadow-[0_0_20px_rgba(0,245,255,0.3)]">
            <Shield className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-white tracking-tighter uppercase italic">
              AEGIS <span className="text-cyber-accent">PREDICT</span>
            </h1>
            <p className="text-sm text-gray-500 font-mono uppercase tracking-widest">
              Strategic Threat Intelligence Portal
            </p>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-cyber-border to-transparent my-4" />

          <div className="w-full space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-accent opacity-50" />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="OPERATOR NAME" 
                className="w-full bg-black border border-cyber-border rounded-xl py-3 pl-10 pr-4 text-sm font-mono focus:border-cyber-accent outline-none transition-all placeholder:text-gray-700 uppercase"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyber-accent opacity-50" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ACCESS EMAIL" 
                className="w-full bg-black border border-cyber-border rounded-xl py-3 pl-10 pr-4 text-sm font-mono focus:border-cyber-accent outline-none transition-all placeholder:text-gray-700 uppercase"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full group relative overflow-hidden bg-white text-black font-bold py-4 rounded-xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
          >
            <div className="absolute inset-0 bg-cyber-accent opacity-0 group-hover:opacity-10 transition-opacity" />
            <div className="flex items-center justify-center gap-3">
              {loading ? "AUTHORIZING..." : "INITIALIZE UPLINK"}
            </div>
          </button>

          {error && (
            <p className="text-cyber-danger text-xs font-mono uppercase animate-pulse">
              {error}
            </p>
          )}

          <div className="grid grid-cols-2 gap-4 w-full opacity-60">
            <div className="p-3 bg-black/40 rounded-xl border border-cyber-border/50 text-center">
              <Globe className="w-4 h-4 text-cyber-accent mx-auto mb-1" />
              <div className="text-[8px] text-gray-500 uppercase font-mono tracking-tighter">Global Matrix</div>
            </div>
            <div className="p-3 bg-black/40 rounded-xl border border-cyber-border/50 text-center">
              <Zap className="w-4 h-4 text-cyber-warning mx-auto mb-1" />
              <div className="text-[8px] text-gray-500 uppercase font-mono tracking-tighter">AI Oracle</div>
            </div>
          </div>

          <div className="text-[10px] text-gray-700 font-mono uppercase tracking-[0.2em] pt-4">
            Security Level: Alpha • v3.4.0
          </div>
        </form>
      </motion.div>

      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
    </div>
  );
}
