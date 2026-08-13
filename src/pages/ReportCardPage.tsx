import React, { useState, useEffect } from 'react';
import { Printer, School, User, Calendar, Award, FileSpreadsheet, ChevronDown, CheckCircle } from 'lucide-react';
import { Student, StudentReportData } from '../types';
import { api } from '../services/api';

interface ReportCardPageProps {
  initialStudentId?: string;
}

export const ReportCardPage: React.FC<ReportCardPageProps> = ({ initialStudentId }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [reportData, setReportData] = useState<StudentReportData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getStudents().then((data) => {
      setStudents(data);
      if (initialStudentId && data.some((s) => s.id === initialStudentId)) {
        setSelectedStudentId(initialStudentId);
      } else if (data.length > 0) {
        setSelectedStudentId(data[0].id);
      }
    });
  }, [initialStudentId]);

  useEffect(() => {
    if (!selectedStudentId) return;

    setLoading(true);
    api.getStudentReport(selectedStudentId)
      .then((data) => setReportData(data))
      .catch((err) => console.error('Error fetching report:', err))
      .finally(() => setLoading(false));
  }, [selectedStudentId]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Filter & Print Action Bar (Hidden when printing) */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
        <div className="w-full sm:w-80">
          <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Pilih Siswa SD</label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 outline-none focus:border-sky-500 cursor-pointer"
          >
            {students.map((st) => (
              <option key={st.id} value={st.id}>
                {st.name} ({st.className} - NISN: {st.nisn})
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handlePrint}
          disabled={!reportData || loading}
          className="w-full sm:w-auto px-4 py-2 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white font-semibold text-sm rounded-lg shadow-sm shadow-sky-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Cetak Rapor (PDF / Printer)</span>
        </button>
      </div>

      {/* Printable Report Card Document */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-xs font-medium text-slate-500">Menyiapkan Rapor Hasil Belajar...</p>
        </div>
      ) : !reportData ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200/80">
          <p className="text-xs font-medium text-slate-500">Pilih siswa untuk melihat lembar Rapor.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm max-w-4xl mx-auto space-y-6 text-slate-800 font-sans print:shadow-none print:border-none print:p-0 print:max-w-none">
          {/* Print specific CSS */}
          <style>{`
            @media print {
              body {
                background: #ffffff !important;
                color: #000000 !important;
              }
              header, aside, .print\\:hidden {
                display: none !important;
              }
              .print\\:shadow-none {
                box-shadow: none !important;
              }
            }
          `}</style>

          {/* Kop Sekolah */}
          <div className="text-center border-b-2 border-slate-900 pb-4">
            <h2 className="text-xl font-extrabold uppercase tracking-wide text-slate-900">{reportData.settings.schoolName}</h2>
            <p className="text-xs text-slate-600 mt-1 font-medium">{reportData.settings.schoolAddress}</p>
            <p className="text-[11px] text-slate-500 font-mono mt-0.5">NPSN: {reportData.settings.npsn}</p>
            <div className="mt-3 inline-block px-4 py-1 bg-slate-100 font-extrabold text-xs text-slate-900 uppercase tracking-widest border border-slate-300 rounded-md">
              RAPOR HASIL BELAJAR (KURIKULUM MERDEKA)
            </div>
          </div>

          {/* Student Identitas Grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-xs bg-slate-50/70 p-4 rounded-xl border border-slate-200 print:bg-transparent">
            <div className="space-y-1.5">
              <div className="flex">
                <span className="w-32 text-slate-500 font-medium">Nama Siswa</span>
                <span className="font-bold text-slate-900">: {reportData.student.name}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500 font-medium">NISN / NIS</span>
                <span className="font-bold font-mono text-slate-900">: {reportData.student.nisn} / {reportData.student.nis}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500 font-medium">Tempat, Tgl Lahir</span>
                <span className="font-medium text-slate-800">: {reportData.student.birthPlace}, {reportData.student.birthDate}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex">
                <span className="w-32 text-slate-500 font-medium">Kelas</span>
                <span className="font-bold text-slate-900">: {reportData.student.className}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500 font-medium">Fase</span>
                <span className="font-bold text-slate-900">: Fase B (SD Kelas 4)</span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500 font-medium">Semester / T.A.</span>
                <span className="font-bold text-slate-900">: {reportData.settings.currentSemester} / {reportData.settings.academicYear}</span>
              </div>
            </div>
          </div>

          {/* Table A: Nilai Hasil Belajar */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">A. Nilai Hasil Belajar & Capaian Pembelajaran</h4>
            <div className="border border-slate-300 rounded-lg overflow-hidden">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-300 font-bold uppercase text-slate-700">
                    <th className="py-2.5 px-3 w-10 text-center border-r border-slate-300">No</th>
                    <th className="py-2.5 px-3 border-r border-slate-300">Mata Pelajaran</th>
                    <th className="py-2.5 px-3 w-16 text-center border-r border-slate-300">Nilai Akhir</th>
                    <th className="py-2.5 px-3 w-16 text-center border-r border-slate-300">Predikat</th>
                    <th className="py-2.5 px-3">Capaian Pembelajaran (Deskripsi)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-medium">
                  {reportData.grades.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-4 text-center text-slate-500">
                        Belum ada data nilai tersimpan untuk siswa ini.
                      </td>
                    </tr>
                  ) : (
                    reportData.grades.map((g, idx) => (
                      <tr key={g.id}>
                        <td className="py-2.5 px-3 text-center border-r border-slate-300 font-mono">{idx + 1}</td>
                        <td className="py-2.5 px-3 border-r border-slate-300 font-bold text-slate-900">{g.subjectName}</td>
                        <td className="py-2.5 px-3 text-center border-r border-slate-300 font-extrabold text-slate-900">{g.finalGrade}</td>
                        <td className="py-2.5 px-3 text-center border-r border-slate-300 font-bold">{g.predicate}</td>
                        <td className="py-2.5 px-3 text-slate-700 text-[11px] leading-relaxed">{g.notes}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table B: Ekstrakurikuler */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">B. Kegiatan Ekstrakurikuler</h4>
              <div className="border border-slate-300 rounded-lg overflow-hidden">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-300 font-bold uppercase text-slate-700">
                      <th className="py-2 px-3 border-r border-slate-300">Kegiatan</th>
                      <th className="py-2 px-3 w-20 border-r border-slate-300 text-center">Predikat</th>
                      <th className="py-2 px-3">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {reportData.extracurriculars.map((e, idx) => (
                      <tr key={idx}>
                        <td className="py-2 px-3 border-r border-slate-300 font-bold">{e.name}</td>
                        <td className="py-2 px-3 border-r border-slate-300 text-center font-semibold">{e.grade}</td>
                        <td className="py-2 px-3 text-[11px] text-slate-600">{e.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table C: Ketidakhadiran */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">C. Ketidakhadiran</h4>
              <div className="border border-slate-300 rounded-lg p-3 space-y-2 text-xs font-medium bg-slate-50/50">
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-600">Sakit</span>
                  <span className="font-bold text-slate-800">: {reportData.attendance.sakit} hari</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-1.5">
                  <span className="text-slate-600">Izin</span>
                  <span className="font-bold text-slate-800">: {reportData.attendance.izin} hari</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Tanpa Keterangan</span>
                  <span className="font-bold text-slate-800">: {reportData.attendance.tanpaKeterangan} hari</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section D: Catatan Wali Kelas */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">D. Catatan Wali Kelas</h4>
            <div className="border border-slate-300 rounded-lg p-3 text-xs italic text-slate-800 bg-slate-50/50 leading-relaxed">
              "{reportData.teacherNotes}"
            </div>
          </div>

          {/* Signatures Footer */}
          <div className="pt-6 grid grid-cols-3 gap-4 text-center text-xs font-medium text-slate-800">
            <div>
              <p className="mb-14">Mengetahui,<br />Orang Tua / Wali Siswa</p>
              <p className="font-bold underline">( {reportData.student.parentName || '...............................'} )</p>
            </div>

            <div>
              <p className="mb-14">Wali Kelas 4A</p>
              <p className="font-bold underline">Siti Rahmah, S.Pd.</p>
              <p className="text-[10px] text-slate-500 font-mono">NIP. 198911052014022001</p>
            </div>

            <div>
              <p className="mb-14">Jakarta, 20 Desember 2024<br />Kepala Sekolah</p>
              <p className="font-bold underline">{reportData.settings.principalName}</p>
              <p className="text-[10px] text-slate-500 font-mono">NIP. {reportData.settings.principalNip}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
