export type Role = 'admin' | 'guru_wali' | 'kepala_sekolah';

export interface User {
  id: string;
  username: string;
  name: string;
  nip: string;
  role: Role;
  handledClass?: string; // e.g. "Kelas 4A"
  email: string;
  avatarUrl?: string;
  status: 'active' | 'inactive';
}

export interface Student {
  id: string;
  nisn: string;
  nis: string;
  name: string;
  gender: 'L' | 'P';
  className: string; // e.g. "Kelas 4A"
  birthPlace: string;
  birthDate: string;
  address: string;
  parentName: string;
  parentPhone: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  category: 'Wajib' | 'Muatan Lokal' | 'Peminatan';
  kkm: number; // Kriteria Ketuntasan Minimal / KKTP
  classLevel: string; // e.g. "Semua Kelas" or "Kelas 4"
}

export interface Grade {
  id: string;
  studentId: string;
  subjectId: string;
  className: string;
  semester: 'Ganjil' | 'Genap';
  academicYear: string; // e.g. "2024/2025"
  formatif: number; // Nilai Rata-rata Formatif (Tugas, Harian)
  sumatifSTS: number; // Sumatif Tengah Semester
  sumatifSAS: number; // Sumatif Akhir Semester
  finalGrade: number; // Calculated NA
  predicate: 'A' | 'B' | 'C' | 'D';
  notes: string;
  updatedAt: string;
}

export interface SchoolSettings {
  schoolName: string;
  npsn: string;
  schoolAddress: string;
  academicYear: string;
  currentSemester: 'Ganjil' | 'Genap';
  principalName: string;
  principalNip: string;
}

export interface ClassAverage {
  className: string;
  average: number;
  studentCount: number;
}

export interface SubjectAverage {
  subjectName: string;
  average: number;
}

export interface TopStudent {
  studentId: string;
  studentName: string;
  className: string;
  averageGrade: number;
  rank: number;
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalSubjects: number;
  overallAverage: number;
  passRatePercentage: number;
  classAverages: ClassAverage[];
  subjectAverages: SubjectAverage[];
  topStudents: TopStudent[];
  gradeDistribution: {
    A: number;
    B: number;
    C: number;
    D: number;
  };
}

export interface StudentReportData {
  student: Student;
  grades: (Grade & { subjectName: string; subjectCode: string; kkm: number })[];
  attendance: {
    sakit: number;
    izin: number;
    tanpaKeterangan: number;
  };
  extracurriculars: {
    name: string;
    grade: 'Sangat Baik' | 'Baik' | 'Cukup';
    description: string;
  }[];
  teacherNotes: string;
  settings: SchoolSettings;
}
