import React, { useState } from 'react';
import { School, Lock, User, KeyRound, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login, loading } = useAuth();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await login(username, password);
    } catch (err: any) {
      setError(err.message || 'Gagal masuk. Periksa kembali username dan password.');
    }
  };

  const setPreset = (usr: string, pwd: string) => {
    setUsername(usr);
    setPassword(pwd);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glow Accents */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden relative z-10 border border-slate-200">
        {/* Header Banner */}
        <div className="bg-slate-900 p-8 text-white text-center relative border-b border-slate-800">
          <div className="w-14 h-14 bg-sky-500/10 rounded-xl mx-auto flex items-center justify-center mb-3 border border-sky-500/20">
            <School className="w-8 h-8 text-sky-400" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">SiNilai SD</h1>
          <p className="text-slate-400 text-xs mt-1 font-medium">
            Sistem Informasi Pengelolaan Nilai & Rapor Sekolah Dasar
          </p>
        </div>

        {/* Form Container */}
        <div className="p-8">
          {error && (
            <div className="mb-5 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0"></span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Username Guru / Admin
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 text-sm text-slate-800 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 text-sm text-slate-800 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm rounded-lg shadow-sm shadow-sky-200 flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-70 cursor-pointer mt-2"
            >
              {loading ? (
                <span>Memproses Masuk...</span>
              ) : (
                <>
                  <span>Masuk ke Aplikasi</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Preset Demo Accounts */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 text-center">
              Akses Cepat Penguji (Demo)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPreset('admin', 'admin123')}
                className="px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-sky-50 hover:text-sky-700 text-slate-700 text-[11px] font-semibold border border-slate-200 text-center transition-all cursor-pointer"
              >
                Administrator
              </button>
              <button
                type="button"
                onClick={() => setPreset('guru4a', 'guru123')}
                className="px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-sky-50 hover:text-sky-700 text-slate-700 text-[11px] font-semibold border border-slate-200 text-center transition-all cursor-pointer"
              >
                Wali Kelas 4A
              </button>
              <button
                type="button"
                onClick={() => setPreset('kepsek', 'kepsek123')}
                className="px-2.5 py-2 rounded-lg bg-slate-50 hover:bg-sky-50 hover:text-sky-700 text-slate-700 text-[11px] font-semibold border border-slate-200 text-center transition-all cursor-pointer"
              >
                Kepala Sekolah
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 py-3 px-6 text-center border-t border-slate-100">
          <p className="text-[11px] text-slate-500">
            SD Negeri 01 Nusantara • Kurikulum Merdeka & K13
          </p>
        </div>
      </div>
    </div>
  );
};
