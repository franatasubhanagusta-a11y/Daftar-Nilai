import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Award, 
  FileSpreadsheet, 
  Settings, 
  LogOut, 
  School,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const { user, logout } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Data Siswa', icon: GraduationCap },
    { id: 'grades', label: 'Input Nilai Siswa', icon: Award },
    { id: 'subjects', label: 'Mata Pelajaran', icon: BookOpen },
    { id: 'users', label: 'Data Guru & Staf', icon: Users },
    { id: 'reports', label: 'Cetak Rapor SD', icon: FileSpreadsheet },
    { id: 'settings', label: 'Pengaturan Sekolah', icon: Settings },
  ];

  const getRoleLabel = (role?: string) => {
    switch (role) {
      case 'admin':
        return 'Administrator';
      case 'guru_wali':
        return `Wali ${user?.handledClass || 'Kelas'}`;
      case 'kepala_sekolah':
        return 'Kepala Sekolah';
      default:
        return 'Pengguna';
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-xs transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside 
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-slate-300 flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-slate-800 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div>
          <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
            <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm shrink-0">
              S
            </div>
            <div>
              <h1 className="text-white font-bold leading-none text-sm tracking-tight">SD NEGERI 01</h1>
              <p className="text-xs text-slate-400 opacity-80 mt-1 font-medium">SiNilai Akademik</p>
            </div>
          </div>

          {/* User Info Card */}
          {user && (
            <div className="mx-4 my-4 p-3 rounded-lg bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-sm border border-sky-400/30">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <p className="text-[11px] text-slate-400 truncate">{getRoleLabel(user.role)}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Items */}
          <nav className="py-4">
            <p className="px-4 mb-3 uppercase text-[10px] font-bold tracking-widest text-slate-500">Menu Utama</p>
            <ul className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsOpen(false);
                      }}
                      className={`w-full px-4 py-3 flex items-center justify-between text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-slate-800 text-white border-l-4 border-sky-500'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`w-5 h-5 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      {isActive && <ChevronRight className="w-4 h-4 text-sky-400" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Footer & Academic Year Box */}
        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800 rounded-lg p-3.5 mb-3">
            <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Tahun Ajaran Aktif</p>
            <p className="text-xs text-white font-medium">2024 / 2025 - Ganjil</p>
          </div>

          <button
            onClick={() => logout()}
            className="w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Aplikasi</span>
          </button>
        </div>
      </aside>
    </>
  );
};
