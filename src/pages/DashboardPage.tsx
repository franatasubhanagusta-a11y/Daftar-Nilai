import React, { useEffect, useState } from 'react';
import { 
  Users, 
  GraduationCap, 
  Award, 
  BookOpen, 
  TrendingUp, 
  CheckCircle, 
  PlusCircle, 
  FileText, 
  Printer,
  ChevronRight,
  Sparkles,
  Trophy
} from 'lucide-react';
import { DashboardStats } from '../types';
import { api } from '../services/api';

interface DashboardPageProps {
  onNavigate: (tab: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboardStats()
      .then((data) => setStats(data))
      .catch((err) => console.error('Error fetching dashboard stats:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-slate-600">Memuat data ringkasan dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-xl bg-slate-900 p-6 sm:p-8 text-white shadow-sm border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-sky-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-sky-400 text-xs font-bold mb-3 border border-slate-700">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>Sistem Rapor Digital Kurikulum Merdeka</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Selamat Datang di SiNilai SD
          </h2>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">
            Kelola data siswa, daftar nilai formatif & sumatif, serta cetak Rapor Hasil Belajar Sekolah Dasar secara efisien dan akurat.
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={() => onNavigate('grades')}
              className="bg-sky-500 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm shadow-sky-900/40 hover:bg-sky-600 flex items-center gap-2 cursor-pointer transition-colors"
            >
              <PlusCircle className="w-4 h-4 text-white" />
              <span>Input Nilai Siswa</span>
            </button>
            <button
              onClick={() => onNavigate('reports')}
              className="bg-white border border-slate-200 text-slate-800 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span>Cetak Rapor SD</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Siswa */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Total Siswa Aktif</p>
          <p className="text-2xl font-bold text-slate-900">{stats?.totalStudents || 0} Siswa</p>
          <div className="mt-2 flex items-center text-[10px] text-green-600 font-bold">
            <span>Kelas 1 - Kelas 6</span>
          </div>
        </div>

        {/* Rata-Rata Nilai */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Rata-Rata Sekolah</p>
          <p className="text-2xl font-bold text-slate-900">{stats?.overallAverage || 0}</p>
          <div className="mt-2 flex items-center text-[10px] text-sky-600 font-bold">
            <span>Skala 0 - 100</span>
          </div>
        </div>

        {/* Tingkat Kelulusan / Tuntas */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tingkat Ketuntasan</p>
          <p className="text-2xl font-bold text-slate-900">{stats?.passRatePercentage || 0}%</p>
          <div className="mt-2 flex items-center text-[10px] text-amber-600 font-bold">
            <span>Diatas KKTP / KKM</span>
          </div>
        </div>

        {/* Total Mata Pelajaran */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Mata Pelajaran</p>
          <p className="text-2xl font-bold text-slate-900">{stats?.totalSubjects || 0} Mapel</p>
          <div className="mt-2 flex items-center text-[10px] text-slate-500 font-bold">
            <span>Kurikulum SD</span>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Class Performance & Top Students */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Class Averages Column (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-bold text-slate-900">Rata-Rata Nilai Per Kelas</h3>
              <p className="text-xs text-slate-500 mt-0.5">Perbandingan performa nilai rata-rata tiap rombel kelas</p>
            </div>
            <button
              onClick={() => onNavigate('grades')}
              className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 cursor-pointer"
            >
              <span>Lihat Detail</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {stats?.classAverages.map((item) => (
              <div key={item.className} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">{item.className}</span>
                  <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                    {item.average} pts ({item.studentCount} Siswa)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-500 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, item.average)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Predicate Breakdown */}
          <div className="pt-4 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Distribusi Predikat Capaian Pembelajaran</p>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-3 rounded-lg bg-green-50 border border-green-100">
                <span className="block text-lg font-bold text-green-700">{stats?.gradeDistribution.A}</span>
                <span className="text-[10px] font-bold text-green-600">Predikat A</span>
              </div>
              <div className="p-3 rounded-lg bg-sky-50 border border-sky-100">
                <span className="block text-lg font-bold text-sky-700">{stats?.gradeDistribution.B}</span>
                <span className="text-[10px] font-bold text-sky-600">Predikat B</span>
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-100">
                <span className="block text-lg font-bold text-amber-700">{stats?.gradeDistribution.C}</span>
                <span className="text-[10px] font-bold text-amber-600">Predikat C</span>
              </div>
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-100">
                <span className="block text-lg font-bold text-rose-700">{stats?.gradeDistribution.D}</span>
                <span className="text-[10px] font-bold text-rose-600">Predikat D</span>
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard Column (1 col) */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
              <Trophy className="w-5 h-5 text-amber-500" />
              <div>
                <h3 className="font-bold text-slate-900">5 Besar Siswa Berprestasi</h3>
                <p className="text-xs text-slate-500">Peringkat nilai tertinggi sekolah</p>
              </div>
            </div>

            <div className="space-y-3">
              {stats?.topStudents.map((st) => (
                <div
                  key={st.studentId}
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100 hover:bg-sky-50/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${
                        st.rank === 1
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : st.rank === 2
                          ? 'bg-slate-200 text-slate-700'
                          : st.rank === 3
                          ? 'bg-amber-700/10 text-amber-900'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {st.rank}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-800 leading-snug">{st.studentName}</p>
                      <p className="text-[11px] text-slate-500">{st.className}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-extrabold text-sky-700 bg-sky-100 px-2 py-1 rounded">
                      {st.averageGrade}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('reports')}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Cetak Rapor Siswa</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
