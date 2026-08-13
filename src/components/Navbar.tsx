import React from 'react';
import { Menu, Calendar, School, Search, Bell, Sparkles, User as UserIcon } from 'lucide-react';
import { SchoolSettings } from '../types';

interface NavbarProps {
  onToggleSidebar: () => void;
  settings: SchoolSettings | null;
  activeTabTitle: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, settings, activeTabTitle }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center space-x-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 focus:outline-none transition-colors"
          aria-label="Buka Menu Navigasi"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center space-x-2 text-slate-400 text-sm">
          <span className="hidden sm:inline">SiNilai SD</span>
          <span className="hidden sm:inline">/</span>
          <span className="text-slate-900 font-semibold">{activeTabTitle}</span>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* School Badge */}
        <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
          <School className="w-3.5 h-3.5 text-sky-600" />
          <span className="truncate max-w-[200px]">{settings?.schoolName || 'SD NEGERI 01 NUSANTARA'}</span>
        </div>

        {/* Academic Semester Badge */}
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200">
          <Calendar className="w-3.5 h-3.5 text-sky-600" />
          <span>T.A. {settings?.academicYear || '2024/2025'} ({settings?.currentSemester || 'Ganjil'})</span>
        </div>

        {/* Quick Notification Bell */}
        <div className="relative p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors">
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-sky-500 rounded-full"></span>
          <Bell className="w-5 h-5" />
        </div>
      </div>
    </header>
  );
};
