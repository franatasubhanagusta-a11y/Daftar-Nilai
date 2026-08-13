import React, { useState, useEffect } from 'react';
import { 
  Award, 
  BookOpen, 
  Save, 
  CheckCircle, 
  AlertCircle, 
  HelpCircle, 
  Layers, 
  Search, 
  RefreshCw,
  Info
} from 'lucide-react';
import { Student, Subject, Grade } from '../types';
import { api } from '../services/api';

export const GradesPage: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<string>('Kelas 4A');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [students, setStudents] = useState<Student[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [gradesMap, setGradesMap] = useState<Record<string, { formatif: number; sumatifSTS: number; sumatifSAS: number; notes: string }>>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const classList = ['Kelas 1A', 'Kelas 2A', 'Kelas 3A', 'Kelas 4A', 'Kelas 5B', 'Kelas 6A'];

  useEffect(() => {
    // Load subjects first
    api.getSubjects().then((data) => {
      setSubjects(data);
      if (data.length > 0) {
        setSelectedSubjectId(data[0].id);
      }
    });
  }, []);

  useEffect(() => {
    if (!selectedClass || !selectedSubjectId) return;

    const loadData = async () => {
      setLoading(true);
      try {
        const [studentList, existingGrades] = await Promise.all([
          api.getStudents(selectedClass),
          api.getGrades({ className: selectedClass, subjectId: selectedSubjectId }),
        ]);

        setStudents(studentList);

        // Map existing grades by studentId
        const newMap: Record<string, { formatif: number; sumatifSTS: number; sumatifSAS: number; notes: string }> = {};
        studentList.forEach((st) => {
          const g = existingGrades.find((grade) => grade.studentId === st.id);
          if (g) {
            newMap[st.id] = {
              formatif: g.formatif,
              sumatifSTS: g.sumatifSTS,
              sumatifSAS: g.sumatifSAS,
              notes: g.notes,
            };
          } else {
            // Default placeholder
            newMap[st.id] = {
              formatif: 80,
              sumatifSTS: 80,
              sumatifSAS: 80,
              notes: '',
            };
          }
        });
        setGradesMap(newMap);
      } catch (err: any) {
        showFeedback('Gagal memuat data nilai', 'error');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [selectedClass, selectedSubjectId]);

  const showFeedback = (message: string, type: 'success' | 'error') => {
    setFeedback({ message, type });
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleInputChange = (studentId: string, field: 'formatif' | 'sumatifSTS' | 'sumatifSAS', val: string) => {
    const num = Math.min(100, Math.max(0, Number(val) || 0));
    setGradesMap((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: num,
      },
    }));
  };

  const handleSaveAll = async () => {
    if (!selectedClass || !selectedSubjectId) return;
    setSaving(true);
    try {
      const payload = students.map((st) => {
        const item = gradesMap[st.id] || { formatif: 0, sumatifSTS: 0, sumatifSAS: 0, notes: '' };
        return {
          studentId: st.id,
          subjectId: selectedSubjectId,
          className: selectedClass,
          formatif: item.formatif,
          sumatifSTS: item.sumatifSTS,
          sumatifSAS: item.sumatifSAS,
          notes: item.notes,
        };
      });

      await api.batchSaveGrades(payload);
      showFeedback(`Berhasil menyimpan nilai ${students.length} siswa!`, 'success');
    } catch (err: any) {
      showFeedback(err.message || 'Gagal menyimpan nilai', 'error');
    } finally {
      setSaving(false);
    }
  };

  // Helper formula NA & Predicate
  const calcNA = (fmt: number, sts: number, sas: number) => {
    return Math.round(fmt * 0.4 + sts * 0.3 + sas * 0.3);
  };

  const getPredicate = (na: number) => {
    if (na >= 88) return { label: 'A', bg: 'bg-green-100 text-green-700 font-bold px-2 py-1 rounded', text: 'Sangat Baik' };
    if (na >= 75) return { label: 'B', bg: 'bg-sky-100 text-sky-700 font-bold px-2 py-1 rounded', text: 'Baik' };
    if (na >= 65) return { label: 'C', bg: 'bg-amber-100 text-amber-700 font-bold px-2 py-1 rounded', text: 'Cukup' };
    return { label: 'D', bg: 'bg-rose-100 text-rose-700 font-bold px-2 py-1 rounded', text: 'Perlu Bimbingan' };
  };

  const currentSubject = subjects.find((s) => s.id === selectedSubjectId);

  return (
    <div className="space-y-6">
      {/* Alert Feedback */}
      {feedback && (
        <div
          className={`p-4 rounded-xl text-sm font-semibold flex items-center justify-between shadow-xs ${
            feedback.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === 'success' ? <CheckCircle className="w-5 h-5 text-emerald-600" /> : <AlertCircle className="w-5 h-5 text-rose-600" />}
            <span>{feedback.message}</span>
          </div>
        </div>
      )}

      {/* Filter Header Card */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Lembar Penilaian Siswa SD</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Formulasinya: <strong className="text-slate-700">40% Formatif + 30% Sumatif STS + 30% Sumatif SAS</strong>
            </p>
          </div>

          <button
            onClick={handleSaveAll}
            disabled={saving || loading || students.length === 0}
            className="w-full sm:w-auto px-4 py-2 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white font-semibold text-sm rounded-lg shadow-sm shadow-sky-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {saving ? (
              <span>Menyimpan Nilai...</span>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Simpan Seluruh Nilai</span>
              </>
            )}
          </button>
        </div>

        {/* Dropdown Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">Pilih Rombel Kelas</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 outline-none focus:border-sky-500 focus:bg-white transition-all cursor-pointer"
            >
              {classList.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">Pilih Mata Pelajaran</label>
            <select
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 outline-none focus:border-sky-500 focus:bg-white transition-all cursor-pointer"
            >
              {subjects.map((sbj) => (
                <option key={sbj.id} value={sbj.id}>
                  {sbj.code} - {sbj.name} (KKTP: {sbj.kkm})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grade Table Input */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p className="text-xs font-medium text-slate-500">Memuat data nilai siswa...</p>
          </div>
        ) : students.length === 0 ? (
          <div className="p-12 text-center">
            <Info className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-bold text-slate-700">Tidak ada siswa terdaftar di {selectedClass}</p>
            <p className="text-[11px] text-slate-500 mt-1">Tambahkan siswa ke kelas ini di menu Data Siswa.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-slate-500 text-[11px] font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 w-12 text-center">No</th>
                  <th className="px-6 py-4 min-w-[180px]">Nama Siswa (NISN)</th>
                  <th className="px-6 py-4 text-center w-28">Formatif (40%)</th>
                  <th className="px-6 py-4 text-center w-28">Sumatif STS (30%)</th>
                  <th className="px-6 py-4 text-center w-28">Sumatif SAS (30%)</th>
                  <th className="px-6 py-4 text-center w-24">Nilai Akhir (NA)</th>
                  <th className="px-6 py-4 text-center w-28">Predikat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {students.map((st, idx) => {
                  const item = gradesMap[st.id] || { formatif: 0, sumatifSTS: 0, sumatifSAS: 0, notes: '' };
                  const na = calcNA(item.formatif, item.sumatifSTS, item.sumatifSAS);
                  const pred = getPredicate(na);

                  return (
                    <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-center text-slate-400 font-mono text-[11px]">{idx + 1}</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{st.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono">{st.nisn}</div>
                      </td>
                      {/* Formatif */}
                      <td className="px-6 py-4 text-center">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={item.formatif}
                          onChange={(e) => handleInputChange(st.id, 'formatif', e.target.value)}
                          className="w-20 text-center py-1 px-2 rounded-lg border border-slate-200 font-bold text-slate-800 text-xs focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none"
                        />
                      </td>
                      {/* STS */}
                      <td className="px-6 py-4 text-center">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={item.sumatifSTS}
                          onChange={(e) => handleInputChange(st.id, 'sumatifSTS', e.target.value)}
                          className="w-20 text-center py-1 px-2 rounded-lg border border-slate-200 font-bold text-slate-800 text-xs focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none"
                        />
                      </td>
                      {/* SAS */}
                      <td className="px-6 py-4 text-center">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={item.sumatifSAS}
                          onChange={(e) => handleInputChange(st.id, 'sumatifSAS', e.target.value)}
                          className="w-20 text-center py-1 px-2 rounded-lg border border-slate-200 font-bold text-slate-800 text-xs focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none"
                        />
                      </td>
                      {/* Calculated NA */}
                      <td className="px-6 py-4 text-center">
                        <span className="inline-block bg-sky-100 text-sky-700 px-2 py-1 rounded font-bold">
                          {na}
                        </span>
                      </td>
                      {/* Predicate Badge */}
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-block ${pred.bg}`}>
                          {pred.label} ({pred.text})
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
