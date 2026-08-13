import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { StudentsPage } from './pages/StudentsPage';
import { GradesPage } from './pages/GradesPage';
import { SubjectsPage } from './pages/SubjectsPage';
import { UsersPage } from './pages/UsersPage';
import { ReportCardPage } from './pages/ReportCardPage';
import { SettingsPage } from './pages/SettingsPage';
import { SchoolSettings } from './types';
import { api } from './services/api';

function MainApp() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [settings, setSettings] = useState<SchoolSettings | null>(null);
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (user) {
      api.getSettings().then((s) => setSettings(s)).catch(() => {});
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3 text-white">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-semibold tracking-wider uppercase text-slate-400">Menyiapkan SiNilai SD...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  const handleSelectStudentReport = (studentId: string) => {
    setSelectedStudentForReport(studentId);
    setActiveTab('reports');
  };

  const getTabTitle = (tab: string) => {
    switch (tab) {
      case 'dashboard': return 'Dashboard Utama';
      case 'students': return 'Pengelolaan Data Siswa';
      case 'grades': return 'Input & Transkrip Nilai';
      case 'subjects': return 'Mata Pelajaran SD';
      case 'users': return 'Data Pengguna & Guru';
      case 'reports': return 'Cetak Rapor SD';
      case 'settings': return 'Pengaturan Profil Sekolah';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100/70 font-sans flex text-slate-800 antialiased">
      {/* Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <Navbar
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          settings={settings}
          activeTabTitle={getTabTitle(activeTab)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && <DashboardPage onNavigate={setActiveTab} />}
          {activeTab === 'students' && <StudentsPage onSelectStudentReport={handleSelectStudentReport} />}
          {activeTab === 'grades' && <GradesPage />}
          {activeTab === 'subjects' && <SubjectsPage />}
          {activeTab === 'users' && <UsersPage />}
          {activeTab === 'reports' && <ReportCardPage initialStudentId={selectedStudentForReport} />}
          {activeTab === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
