import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { User, Student, Subject, Grade, SchoolSettings, DashboardStats } from "./src/types";

// Initial School Settings
let schoolSettings: SchoolSettings = {
  schoolName: "SD NEGERI 01 NUSANTARA",
  npsn: "20108922",
  schoolAddress: "Jl. Merdeka No. 45, Kecamatan Gambir, Jakarta Pusat",
  academicYear: "2024/2025",
  currentSemester: "Ganjil",
  principalName: "Drs. H. Mulyadi, M.Pd.",
  principalNip: "196803121992031004",
};

// Seed Users (Teachers & Admins)
let users: User[] = [
  {
    id: "usr-1",
    username: "admin",
    name: "Ahmad Subagja, S.Kom",
    nip: "198504202010011002",
    role: "admin",
    email: "admin@sdn01nusantara.sch.id",
    status: "active",
  },
  {
    id: "usr-2",
    username: "guru4a",
    name: "Siti Rahmah, S.Pd.",
    nip: "198911052014022001",
    role: "guru_wali",
    handledClass: "Kelas 4A",
    email: "sitirahmah@sdn01nusantara.sch.id",
    status: "active",
  },
  {
    id: "usr-3",
    username: "guru5b",
    name: "Bambang Kurniawan, S.Pd.SD",
    nip: "198207152008011005",
    role: "guru_wali",
    handledClass: "Kelas 5B",
    email: "bambang@sdn01nusantara.sch.id",
    status: "active",
  },
  {
    id: "usr-4",
    username: "kepsek",
    name: "Drs. H. Mulyadi, M.Pd.",
    nip: "196803121992031004",
    role: "kepala_sekolah",
    email: "kepsek@sdn01nusantara.sch.id",
    status: "active",
  },
];

// Seed Elementary School Subjects (Kurikulum Merdeka SD)
let subjects: Subject[] = [
  { id: "sbj-1", code: "PAI", name: "Pendidikan Agama dan Budi Pekerti", category: "Wajib", kkm: 75, classLevel: "Semua Kelas" },
  { id: "sbj-2", code: "PANCASILA", name: "Pendidikan Pancasila", category: "Wajib", kkm: 75, classLevel: "Semua Kelas" },
  { id: "sbj-3", code: "INDO", name: "Bahasa Indonesia", category: "Wajib", kkm: 72, classLevel: "Semua Kelas" },
  { id: "sbj-4", code: "MTK", name: "Matematika", category: "Wajib", kkm: 70, classLevel: "Semua Kelas" },
  { id: "sbj-5", code: "IPAS", name: "IPAS (Ilmu Pengetahuan Alam dan Sosial)", category: "Wajib", kkm: 72, classLevel: "Kelas 3-6" },
  { id: "sbj-6", code: "PJOK", name: "PJOK (Pendidikan Jasmani & Kesehatan)", category: "Wajib", kkm: 75, classLevel: "Semua Kelas" },
  { id: "sbj-7", code: "SENI", name: "Seni dan Budaya (Seni Rupa/Musik)", category: "Wajib", kkm: 75, classLevel: "Semua Kelas" },
  { id: "sbj-8", code: "ING", name: "Bahasa Inggris", category: "Muatan Lokal", kkm: 70, classLevel: "Semua Kelas" },
  { id: "sbj-9", code: "JAWA", name: "Bahasa Daerah (Jawa/Sunda)", category: "Muatan Lokal", kkm: 70, classLevel: "Semua Kelas" },
];

// Seed Students (SD Class 1-6)
let students: Student[] = [
  // Kelas 4A
  {
    id: "std-1",
    nisn: "0134567891",
    nis: "24001",
    name: "Aditya Pratama",
    gender: "L",
    className: "Kelas 4A",
    birthPlace: "Jakarta",
    birthDate: "2014-05-12",
    address: "Jl. Diponegoro No. 12, Jakarta",
    parentName: "Hendra Pratama",
    parentPhone: "081234567801",
  },
  {
    id: "std-2",
    nisn: "0134567892",
    nis: "24002",
    name: "Anisa Rahmawati",
    gender: "P",
    className: "Kelas 4A",
    birthPlace: "Bandung",
    birthDate: "2014-08-22",
    address: "Jl. Mawar No. 4, Jakarta",
    parentName: "Suryadi Rahmawanto",
    parentPhone: "081234567802",
  },
  {
    id: "std-3",
    nisn: "0134567893",
    nis: "24003",
    name: "Bagas Saputra",
    gender: "L",
    className: "Kelas 4A",
    birthPlace: "Bogor",
    birthDate: "2014-03-01",
    address: "Jl. Melati No. 8, Jakarta",
    parentName: "Agus Saputra",
    parentPhone: "081234567803",
  },
  {
    id: "std-4",
    nisn: "0134567894",
    nis: "24004",
    name: "Clarissa Putri",
    gender: "P",
    className: "Kelas 4A",
    birthPlace: "Jakarta",
    birthDate: "2014-11-15",
    address: "Jl. Anggrek No. 19, Jakarta",
    parentName: "Deni Herman",
    parentPhone: "081234567804",
  },
  {
    id: "std-5",
    nisn: "0134567895",
    nis: "24005",
    name: "Dimas Anggara",
    gender: "L",
    className: "Kelas 4A",
    birthPlace: "Semarang",
    birthDate: "2014-02-18",
    address: "Jl. Kenanga No. 2, Jakarta",
    parentName: "Budi Anggara",
    parentPhone: "081234567805",
  },
  // Kelas 5B
  {
    id: "std-6",
    nisn: "0124567896",
    nis: "23011",
    name: "Fadhil Muhammad",
    gender: "L",
    className: "Kelas 5B",
    birthPlace: "Depok",
    birthDate: "2013-06-10",
    address: "Jl. Cempaka No. 5, Jakarta",
    parentName: "Muhammad Irfan",
    parentPhone: "081234567806",
  },
  {
    id: "std-7",
    nisn: "0124567897",
    nis: "23012",
    name: "Gita Gutawa Putri",
    gender: "P",
    className: "Kelas 5B",
    birthPlace: "Surabaya",
    birthDate: "2013-09-04",
    address: "Jl. Flamboyan No. 11, Jakarta",
    parentName: "Erwin Gutawa",
    parentPhone: "081234567807",
  },
  {
    id: "std-8",
    nisn: "0124567898",
    nis: "23013",
    name: "Hafiz Naufal",
    gender: "L",
    className: "Kelas 5B",
    birthPlace: "Bekasi",
    birthDate: "2013-12-29",
    address: "Jl. Dahlia No. 14, Jakarta",
    parentName: "Taufik Hidayat",
    parentPhone: "081234567808",
  },
  // Kelas 6A
  {
    id: "std-9",
    nisn: "0114567899",
    nis: "22001",
    name: "Intan Permata",
    gender: "P",
    className: "Kelas 6A",
    birthPlace: "Yogyakarta",
    birthDate: "2012-04-05",
    address: "Jl. Teratai No. 7, Jakarta",
    parentName: "Bambang Permana",
    parentPhone: "081234567809",
  },
  {
    id: "std-10",
    nisn: "0114567800",
    nis: "22002",
    name: "Kevin Sanjaya",
    gender: "L",
    className: "Kelas 6A",
    birthPlace: "Banyuwangi",
    birthDate: "2012-07-02",
    address: "Jl. Garuda No. 3, Jakarta",
    parentName: "Sukianto",
    parentPhone: "081234567810",
  },
];

// Calculation Helpers
function calculateFinalGrade(formatif: number, sumatifSTS: number, sumatifSAS: number): number {
  const final = Math.round(formatif * 0.4 + sumatifSTS * 0.3 + sumatifSAS * 0.3);
  return Math.min(100, Math.max(0, final));
}

function calculatePredicate(finalGrade: number): 'A' | 'B' | 'C' | 'D' {
  if (finalGrade >= 88) return 'A';
  if (finalGrade >= 75) return 'B';
  if (finalGrade >= 65) return 'C';
  return 'D';
}

function generateNote(subjectName: string, predicate: 'A' | 'B' | 'C' | 'D'): string {
  switch (predicate) {
    case 'A':
      return `Menunjukkan penguasaan yang SANGAT BAIK dalam memahami materi ${subjectName} serta mampu menerapkannya dalam tugas harian.`;
    case 'B':
      return `Menunjukkan penguasaan yang BAIK dalam memahami materi ${subjectName}. Perlu sedikit peningkatan pada ketelitian evaluasi akhir.`;
    case 'C':
      return `CUKUP menguasai materi ${subjectName}. Memerlukan latihan tambahan dan pendampingan untuk pemahaman konsep dasar.`;
    case 'D':
      return `PERLU Bimbingan intensif dalam memahami materi dasar ${subjectName}. Disarankan mengulang materi bersama tutor/orang tua.`;
  }
}

// Seed Grades
let grades: Grade[] = [
  // Student 1 (Aditya Pratama)
  { id: "grd-1", studentId: "std-1", subjectId: "sbj-3", className: "Kelas 4A", semester: "Ganjil", academicYear: "2024/2025", formatif: 85, sumatifSTS: 88, sumatifSAS: 90, finalGrade: 87, predicate: "B", notes: generateNote("Bahasa Indonesia", "B"), updatedAt: "2024-12-10" },
  { id: "grd-2", studentId: "std-1", subjectId: "sbj-4", className: "Kelas 4A", semester: "Ganjil", academicYear: "2024/2025", formatif: 92, sumatifSTS: 90, sumatifSAS: 94, finalGrade: 92, predicate: "A", notes: generateNote("Matematika", "A"), updatedAt: "2024-12-10" },
  { id: "grd-3", studentId: "std-1", subjectId: "sbj-5", className: "Kelas 4A", semester: "Ganjil", academicYear: "2024/2025", formatif: 88, sumatifSTS: 85, sumatifSAS: 89, finalGrade: 87, predicate: "B", notes: generateNote("IPAS", "B"), updatedAt: "2024-12-10" },
  { id: "grd-4", studentId: "std-1", subjectId: "sbj-2", className: "Kelas 4A", semester: "Ganjil", academicYear: "2024/2025", formatif: 90, sumatifSTS: 92, sumatifSAS: 90, finalGrade: 91, predicate: "A", notes: generateNote("Pendidikan Pancasila", "A"), updatedAt: "2024-12-10" },
  
  // Student 2 (Anisa Rahmawati)
  { id: "grd-5", studentId: "std-2", subjectId: "sbj-3", className: "Kelas 4A", semester: "Ganjil", academicYear: "2024/2025", formatif: 95, sumatifSTS: 94, sumatifSAS: 96, finalGrade: 95, predicate: "A", notes: generateNote("Bahasa Indonesia", "A"), updatedAt: "2024-12-10" },
  { id: "grd-6", studentId: "std-2", subjectId: "sbj-4", className: "Kelas 4A", semester: "Ganjil", academicYear: "2024/2025", formatif: 88, sumatifSTS: 86, sumatifSAS: 90, finalGrade: 88, predicate: "A", notes: generateNote("Matematika", "A"), updatedAt: "2024-12-10" },
  { id: "grd-7", studentId: "std-2", subjectId: "sbj-5", className: "Kelas 4A", semester: "Ganjil", academicYear: "2024/2025", formatif: 92, sumatifSTS: 90, sumatifSAS: 94, finalGrade: 92, predicate: "A", notes: generateNote("IPAS", "A"), updatedAt: "2024-12-10" },

  // Student 3 (Bagas Saputra)
  { id: "grd-8", studentId: "std-3", subjectId: "sbj-3", className: "Kelas 4A", semester: "Ganjil", academicYear: "2024/2025", formatif: 78, sumatifSTS: 75, sumatifSAS: 80, finalGrade: 78, predicate: "B", notes: generateNote("Bahasa Indonesia", "B"), updatedAt: "2024-12-10" },
  { id: "grd-9", studentId: "std-3", subjectId: "sbj-4", className: "Kelas 4A", semester: "Ganjil", academicYear: "2024/2025", formatif: 70, sumatifSTS: 68, sumatifSAS: 72, finalGrade: 70, predicate: "C", notes: generateNote("Matematika", "C"), updatedAt: "2024-12-10" },

  // Student 6 (Fadhil)
  { id: "grd-10", studentId: "std-6", subjectId: "sbj-4", className: "Kelas 5B", semester: "Ganjil", academicYear: "2024/2025", formatif: 84, sumatifSTS: 82, sumatifSAS: 86, finalGrade: 84, predicate: "B", notes: generateNote("Matematika", "B"), updatedAt: "2024-12-10" },
  { id: "grd-11", studentId: "std-6", subjectId: "sbj-5", className: "Kelas 5B", semester: "Ganjil", academicYear: "2024/2025", formatif: 90, sumatifSTS: 88, sumatifSAS: 92, finalGrade: 90, predicate: "A", notes: generateNote("IPAS", "A"), updatedAt: "2024-12-10" },
];

let loggedInUser: User | null = users[0]; // default logged in as Admin for instant usability

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API ROUTES ---

  // Auth
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    const user = users.find((u) => u.username.toLowerCase() === username.toLowerCase());
    if (!user) {
      return res.status(401).json({ message: "Username atau password tidak ditemukan." });
    }
    loggedInUser = user;
    res.json({ user, token: "mock-jwt-token-sd-2025" });
  });

  app.post("/api/auth/logout", (req, res) => {
    loggedInUser = null;
    res.json({ message: "Berhasil keluar" });
  });

  app.get("/api/auth/me", (req, res) => {
    res.json({ user: loggedInUser });
  });

  // Users CRUD
  app.get("/api/users", (req, res) => {
    res.json(users);
  });

  app.post("/api/users", (req, res) => {
    const { username, name, nip, role, handledClass, email, status } = req.body;
    if (!username || !name || !role) {
      return res.status(400).json({ message: "Username, Nama, dan Peran wajib diisi." });
    }
    const newUser: User = {
      id: `usr-${Date.now()}`,
      username,
      name,
      nip: nip || "-",
      role,
      handledClass: handledClass || "",
      email: email || `${username}@sdn01nusantara.sch.id`,
      status: status || "active",
    };
    users.push(newUser);
    res.status(201).json(newUser);
  });

  app.put("/api/users/:id", (req, res) => {
    const { id } = req.params;
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return res.status(404).json({ message: "Pengguna tidak ditemukan" });

    users[index] = { ...users[index], ...req.body };
    res.json(users[index]);
  });

  app.delete("/api/users/:id", (req, res) => {
    const { id } = req.params;
    users = users.filter((u) => u.id !== id);
    res.json({ success: true });
  });

  // Students CRUD
  app.get("/api/students", (req, res) => {
    const { className } = req.query;
    if (className && className !== "Semua Kelas") {
      const filtered = students.filter((s) => s.className === className);
      return res.json(filtered);
    }
    res.json(students);
  });

  app.post("/api/students", (req, res) => {
    const { nisn, nis, name, gender, className, birthPlace, birthDate, address, parentName, parentPhone } = req.body;
    if (!nisn || !name || !className) {
      return res.status(400).json({ message: "NISN, Nama Siswa, dan Kelas wajib diisi." });
    }
    const newStudent: Student = {
      id: `std-${Date.now()}`,
      nisn,
      nis: nis || `${Math.floor(10000 + Math.random() * 90000)}`,
      name,
      gender: gender || "L",
      className,
      birthPlace: birthPlace || "Jakarta",
      birthDate: birthDate || "2014-01-01",
      address: address || "-",
      parentName: parentName || "-",
      parentPhone: parentPhone || "-",
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
  });

  app.put("/api/students/:id", (req, res) => {
    const { id } = req.params;
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) return res.status(404).json({ message: "Siswa tidak ditemukan" });

    students[index] = { ...students[index], ...req.body };
    res.json(students[index]);
  });

  app.delete("/api/students/:id", (req, res) => {
    const { id } = req.params;
    students = students.filter((s) => s.id !== id);
    // Also cleanup grades
    grades = grades.filter((g) => g.studentId !== id);
    res.json({ success: true });
  });

  // Subjects CRUD
  app.get("/api/subjects", (req, res) => {
    res.json(subjects);
  });

  app.post("/api/subjects", (req, res) => {
    const { code, name, category, kkm, classLevel } = req.body;
    if (!code || !name) {
      return res.status(400).json({ message: "Kode dan Nama Mata Pelajaran wajib diisi." });
    }
    const newSubject: Subject = {
      id: `sbj-${Date.now()}`,
      code: code.toUpperCase(),
      name,
      category: category || "Wajib",
      kkm: Number(kkm) || 75,
      classLevel: classLevel || "Semua Kelas",
    };
    subjects.push(newSubject);
    res.status(201).json(newSubject);
  });

  app.put("/api/subjects/:id", (req, res) => {
    const { id } = req.params;
    const index = subjects.findIndex((sbj) => sbj.id === id);
    if (index === -1) return res.status(404).json({ message: "Mata pelajaran tidak ditemukan" });

    subjects[index] = { ...subjects[index], ...req.body };
    res.json(subjects[index]);
  });

  app.delete("/api/subjects/:id", (req, res) => {
    const { id } = req.params;
    subjects = subjects.filter((sbj) => sbj.id !== id);
    res.json({ success: true });
  });

  // Grades API
  app.get("/api/grades", (req, res) => {
    const { className, subjectId, studentId } = req.query;
    let result = [...grades];

    if (className && className !== "Semua Kelas") {
      result = result.filter((g) => g.className === className);
    }
    if (subjectId && subjectId !== "all") {
      result = result.filter((g) => g.subjectId === subjectId);
    }
    if (studentId) {
      result = result.filter((g) => g.studentId === studentId);
    }

    res.json(result);
  });

  app.post("/api/grades", (req, res) => {
    const { studentId, subjectId, className, semester, academicYear, formatif, sumatifSTS, sumatifSAS, notes } = req.body;

    if (!studentId || !subjectId) {
      return res.status(400).json({ message: "ID Siswa dan ID Mata Pelajaran wajib diisi." });
    }

    const fmt = Number(formatif) || 0;
    const sts = Number(sumatifSTS) || 0;
    const sas = Number(sumatifSAS) || 0;

    const finalGrade = calculateFinalGrade(fmt, sts, sas);
    const predicate = calculatePredicate(finalGrade);

    const subject = subjects.find((s) => s.id === subjectId);
    const autoNotes = notes || generateNote(subject ? subject.name : "Mata Pelajaran", predicate);

    // Check if grade already exists for this student + subject + semester + academicYear
    const existingIndex = grades.findIndex(
      (g) =>
        g.studentId === studentId &&
        g.subjectId === subjectId &&
        g.semester === (semester || schoolSettings.currentSemester) &&
        g.academicYear === (academicYear || schoolSettings.academicYear)
    );

    const gradeData: Grade = {
      id: existingIndex >= 0 ? grades[existingIndex].id : `grd-${Date.now()}`,
      studentId,
      subjectId,
      className: className || "Kelas 4A",
      semester: semester || schoolSettings.currentSemester,
      academicYear: academicYear || schoolSettings.academicYear,
      formatif: fmt,
      sumatifSTS: sts,
      sumatifSAS: sas,
      finalGrade,
      predicate,
      notes: autoNotes,
      updatedAt: new Date().toISOString().split("T")[0],
    };

    if (existingIndex >= 0) {
      grades[existingIndex] = gradeData;
    } else {
      grades.push(gradeData);
    }

    res.json(gradeData);
  });

  app.post("/api/grades/batch", (req, res) => {
    const { grades: inputGrades } = req.body;
    if (!Array.isArray(inputGrades)) {
      return res.status(400).json({ message: "Payload grades harus berupa array." });
    }

    let count = 0;
    for (const item of inputGrades) {
      const fmt = Number(item.formatif) || 0;
      const sts = Number(item.sumatifSTS) || 0;
      const sas = Number(item.sumatifSAS) || 0;

      const finalGrade = calculateFinalGrade(fmt, sts, sas);
      const predicate = calculatePredicate(finalGrade);

      const subject = subjects.find((s) => s.id === item.subjectId);
      const autoNotes = item.notes || generateNote(subject ? subject.name : "Mata Pelajaran", predicate);

      const existingIndex = grades.findIndex(
        (g) =>
          g.studentId === item.studentId &&
          g.subjectId === item.subjectId &&
          g.semester === (item.semester || schoolSettings.currentSemester) &&
          g.academicYear === (item.academicYear || schoolSettings.academicYear)
      );

      const gradeObj: Grade = {
        id: existingIndex >= 0 ? grades[existingIndex].id : `grd-${Date.now()}-${Math.random()}`,
        studentId: item.studentId,
        subjectId: item.subjectId,
        className: item.className || "Kelas 4A",
        semester: item.semester || schoolSettings.currentSemester,
        academicYear: item.academicYear || schoolSettings.academicYear,
        formatif: fmt,
        sumatifSTS: sts,
        sumatifSAS: sas,
        finalGrade,
        predicate,
        notes: autoNotes,
        updatedAt: new Date().toISOString().split("T")[0],
      };

      if (existingIndex >= 0) {
        grades[existingIndex] = gradeObj;
      } else {
        grades.push(gradeObj);
      }
      count++;
    }

    res.json({ success: true, count });
  });

  app.delete("/api/grades/:id", (req, res) => {
    const { id } = req.params;
    grades = grades.filter((g) => g.id !== id);
    res.json({ success: true });
  });

  // Settings API
  app.get("/api/settings", (req, res) => {
    res.json(schoolSettings);
  });

  app.put("/api/settings", (req, res) => {
    schoolSettings = { ...schoolSettings, ...req.body };
    res.json(schoolSettings);
  });

  // Dashboard Statistics
  app.get("/api/dashboard/stats", (req, res) => {
    const totalStudents = students.length;
    const totalTeachers = users.filter((u) => u.role === "guru_wali" || u.role === "admin").length;
    const totalSubjects = subjects.length;

    let overallSum = 0;
    grades.forEach((g) => {
      overallSum += g.finalGrade;
    });
    const overallAverage = grades.length > 0 ? Number((overallSum / grades.length).toFixed(1)) : 0;

    // Pass rate (% of grades >= 70)
    const passingGrades = grades.filter((g) => g.finalGrade >= 70).length;
    const passRatePercentage = grades.length > 0 ? Math.round((passingGrades / grades.length) * 100) : 100;

    // Class Averages
    const classMap: Record<string, { sum: number; count: number; studentSet: Set<string> }> = {};
    const classesList = ["Kelas 1A", "Kelas 2A", "Kelas 3A", "Kelas 4A", "Kelas 5B", "Kelas 6A"];

    classesList.forEach((c) => {
      classMap[c] = { sum: 0, count: 0, studentSet: new Set() };
    });

    students.forEach((s) => {
      if (!classMap[s.className]) {
        classMap[s.className] = { sum: 0, count: 0, studentSet: new Set() };
      }
      classMap[s.className].studentSet.add(s.id);
    });

    grades.forEach((g) => {
      if (!classMap[g.className]) {
        classMap[g.className] = { sum: 0, count: 0, studentSet: new Set() };
      }
      classMap[g.className].sum += g.finalGrade;
      classMap[g.className].count += 1;
    });

    const classAverages = Object.keys(classMap).map((cls) => ({
      className: cls,
      average: classMap[cls].count > 0 ? Number((classMap[cls].sum / classMap[cls].count).toFixed(1)) : 78,
      studentCount: classMap[cls].studentSet.size,
    }));

    // Subject Averages
    const subjectAverages = subjects.map((sbj) => {
      const subjectGrades = grades.filter((g) => g.subjectId === sbj.id);
      const avg =
        subjectGrades.length > 0
          ? Number((subjectGrades.reduce((acc, curr) => acc + curr.finalGrade, 0) / subjectGrades.length).toFixed(1))
          : 82;
      return {
        subjectName: sbj.name,
        average: avg,
      };
    });

    // Top Students (Leaderboard)
    const studentGradesMap: Record<string, { sum: number; count: number }> = {};
    grades.forEach((g) => {
      if (!studentGradesMap[g.studentId]) {
        studentGradesMap[g.studentId] = { sum: 0, count: 0 };
      }
      studentGradesMap[g.studentId].sum += g.finalGrade;
      studentGradesMap[g.studentId].count += 1;
    });

    const topStudents = Object.keys(studentGradesMap)
      .map((studentId) => {
        const std = students.find((s) => s.id === studentId);
        const avg = Number((studentGradesMap[studentId].sum / studentGradesMap[studentId].count).toFixed(1));
        return {
          studentId,
          studentName: std ? std.name : "Siswa SD",
          className: std ? std.className : "Kelas 4A",
          averageGrade: avg,
          rank: 0,
        };
      })
      .sort((a, b) => b.averageGrade - a.averageGrade)
      .slice(0, 5)
      .map((st, idx) => ({ ...st, rank: idx + 1 }));

    // Grade Distribution
    const dist = { A: 0, B: 0, C: 0, D: 0 };
    grades.forEach((g) => {
      if (dist[g.predicate] !== undefined) {
        dist[g.predicate]++;
      }
    });

    const stats: DashboardStats = {
      totalStudents,
      totalTeachers,
      totalSubjects,
      overallAverage,
      passRatePercentage,
      classAverages,
      subjectAverages,
      topStudents,
      gradeDistribution: dist,
    };

    res.json(stats);
  });

  // Rapor Student Detailed Endpoint
  app.get("/api/reports/student/:studentId", (req, res) => {
    const { studentId } = req.params;
    const student = students.find((s) => s.id === studentId);
    if (!student) {
      return res.status(404).json({ message: "Siswa tidak ditemukan." });
    }

    const studentGrades = grades
      .filter((g) => g.studentId === studentId)
      .map((g) => {
        const sbj = subjects.find((s) => s.id === g.subjectId);
        return {
          ...g,
          subjectName: sbj ? sbj.name : "Mata Pelajaran",
          subjectCode: sbj ? sbj.code : "MP",
          kkm: sbj ? sbj.kkm : 75,
        };
      });

    const reportData = {
      student,
      grades: studentGrades,
      attendance: {
        sakit: 1,
        izin: 0,
        tanpaKeterangan: 0,
      },
      extracurriculars: [
        { name: "Pramuka Siaga", grade: "Sangat Baik", description: "Aktif dalam kegiatan ketangkasan dan disiplin kelompok." },
        { name: "Seni Musik & Dokter Kecil", grade: "Baik", description: "Menunjukkan antusiasme tinggi saat praktik pertolongan pertama." },
      ],
      teacherNotes: `${student.name} menunjukkan perkembangan akademik yang sangat membanggakan di Semester Ganjil. Terus tingkatkan semangat belajar dan tingkatkan ketelitian pada mata pelajaran Eksakta.`,
      settings: schoolSettings,
    };

    res.json(reportData);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server SiNilai SD running on http://localhost:${PORT}`);
  });
}

startServer();
