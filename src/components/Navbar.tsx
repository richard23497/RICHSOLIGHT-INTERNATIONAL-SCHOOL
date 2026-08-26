import React from 'react';
import {
  GraduationCap,
  LayoutDashboard,
  FileSpreadsheet,
  FileText,
  Users,
  BookOpen,
  Settings,
  Printer,
} from 'lucide-react';
import { SchoolProfile } from '../types';

interface NavbarProps {
  activeTab: 'dashboard' | 'scores' | 'reports' | 'students' | 'classes-subjects' | 'settings';
  setActiveTab: (tab: 'dashboard' | 'scores' | 'reports' | 'students' | 'classes-subjects' | 'settings') => void;
  schoolProfile: SchoolProfile;
  onQuickPrint: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  schoolProfile,
  onQuickPrint,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scores', label: 'Score Entry & Grading', icon: FileSpreadsheet },
    { id: 'reports', label: 'Report Cards & Print', icon: FileText },
    { id: 'students', label: 'Students Roster', icon: Users },
    { id: 'classes-subjects', label: 'Classes & Subjects', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <header className="no-print bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-sm">
      {/* Top Banner with School Name and Term Session */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-md text-base">
              {schoolProfile.logoText || 'EX'}
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white leading-tight">
                {schoolProfile.name}
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                Exam Reporting & Terminal Assessment Portal
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden md:flex items-center space-x-2 bg-slate-800/80 px-3 py-1.5 rounded-md border border-slate-700 text-xs">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-semibold text-slate-200">{schoolProfile.currentTerm}</span>
              <span className="text-slate-400">|</span>
              <span className="text-slate-300">{schoolProfile.session}</span>
            </div>

            <button
              id="quick-print-results-btn"
              onClick={onQuickPrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors shadow-sm"
              title="Quickly jump to report cards & print"
            >
              <Printer className="w-4 h-4" />
              <span>Print Results</span>
            </button>
          </div>
        </div>

        {/* Primary Navigation Tabs */}
        <nav className="flex space-x-1 sm:space-x-2 overflow-x-auto py-2 scrollbar-none text-xs sm:text-sm font-medium">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-md whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white font-semibold shadow-inner'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
