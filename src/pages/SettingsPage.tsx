import React, { useState, useEffect } from 'react';
import { Settings, School, Check, AlertCircle, Save, Calendar, UserCheck } from 'lucide-react';
import { SchoolSettings } from '../types';
import { api } from '../services/api';

export const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<SchoolSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    api.getSettings()
      .then((data) => setSettings(data))
      .catch((err) => showFeedback('Gagal memuat pengaturan sekolah', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const showFeedback = (message: string, type: 'success' | 'error') => {
    setFeedback({ message, type });
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const updated = await api.updateSettings(settings);
      setSettings(updated);
      showFeedback('Pengaturan sekolah berhasil disimpan!', 'success');
    } catch (err: any) {
      showFeedback(err.message || 'Gagal menyimpan pengaturan', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p className="text-xs font-medium text-slate-500">Memuat profil sekolah...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {feedback && (
        <div
          className={`p-4 rounded-xl text-sm font-semibold flex items-center justify-between shadow-xs ${
            feedback.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === 'success' ? <Check className="w-5 h-5 text-emerald-600" /> : <AlertCircle className="w-5 h-5 text-rose-600" />}
            <span>{feedback.message}</span>
          </div>
        </div>
      )}

      {/* Settings Form Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sky-500 text-white flex items-center justify-center shadow-sm">
              <School className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Profil & Pengaturan Sekolah SD</h3>
              <p className="text-xs text-slate-500">Informasi ini akan tercetak pada KOP Rapor siswa</p>
            </div>
          </div>
        </div>

        {settings && (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 border-b border-slate-100 pb-2">
                Identitas Sekolah
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Nama Resmi Sekolah *</label>
                  <input
                    type="text"
                    required
                    value={settings.schoolName}
                    onChange={(e) => setSettings({ ...settings, schoolName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-800 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">NPSN Sekolah *</label>
                  <input
                    type="text"
                    required
                    value={settings.npsn}
                    onChange={(e) => setSettings({ ...settings, npsn: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-bold font-mono text-slate-800 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Alamat Lengkap Sekolah *</label>
                <textarea
                  rows={2}
                  required
                  value={settings.schoolAddress}
                  onChange={(e) => setSettings({ ...settings, schoolAddress: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-xs text-slate-800 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                />
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 border-b border-slate-100 pb-2">
                Tahun Ajaran & Semester Aktif
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Tahun Ajaran *</label>
                  <input
                    type="text"
                    required
                    value={settings.academicYear}
                    onChange={(e) => setSettings({ ...settings, academicYear: e.target.value })}
                    placeholder="2024/2025"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-800 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Semester Aktif *</label>
                  <select
                    value={settings.currentSemester}
                    onChange={(e) => setSettings({ ...settings, currentSemester: e.target.value as 'Ganjil' | 'Genap' })}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-800 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 cursor-pointer"
                  >
                    <option value="Ganjil">Semester 1 (Ganjil)</option>
                    <option value="Genap">Semester 2 (Genap)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-600 border-b border-slate-100 pb-2">
                Pengesahan Kepala Sekolah
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Nama Kepala Sekolah & Gelar *</label>
                  <input
                    type="text"
                    required
                    value={settings.principalName}
                    onChange={(e) => setSettings({ ...settings, principalName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-800 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">NIP Kepala Sekolah *</label>
                  <input
                    type="text"
                    required
                    value={settings.principalNip}
                    onChange={(e) => setSettings({ ...settings, principalNip: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-bold font-mono text-slate-800 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white font-semibold text-sm rounded-lg shadow-sm shadow-sky-200 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Memproses...' : 'Simpan Perubahan'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
