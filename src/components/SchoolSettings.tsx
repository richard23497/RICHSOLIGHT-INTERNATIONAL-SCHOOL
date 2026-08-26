import React, { useState } from 'react';
import {
  Settings,
  School,
  Save,
  CheckCircle,
  RotateCcw,
  Download,
  Upload,
  Sliders,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { SchoolProfile, GradeScaleItem } from '../types';

interface SchoolSettingsProps {
  schoolProfile: SchoolProfile;
  gradingScale: GradeScaleItem[];
  onSaveSchoolProfile: (profile: SchoolProfile) => void;
  onSaveGradingScale: (scale: GradeScaleItem[]) => void;
  onClearAllData: () => void;
  onResetAllData: () => void;
  onImportAllData: (jsonData: string) => void;
  getAllDataAsJson: () => string;
}

export const SchoolSettings: React.FC<SchoolSettingsProps> = ({
  schoolProfile,
  gradingScale,
  onSaveSchoolProfile,
  onSaveGradingScale,
  onClearAllData,
  onResetAllData,
  onImportAllData,
  getAllDataAsJson,
}) => {
  const [profileForm, setProfileForm] = useState<SchoolProfile>(schoolProfile);
  const [scaleForm, setScaleForm] = useState<GradeScaleItem[]>(gradingScale);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSchoolProfile(profileForm);
    showNotification('School profile & academic term details updated!');
  };

  const handleScaleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveGradingScale(scaleForm);
    showNotification('Grading boundaries updated!');
  };

  const handleExportBackup = () => {
    const jsonStr = getAllDataAsJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ExamPortal_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('Backup exported successfully.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        onImportAllData(content);
        showNotification('Data imported successfully!');
      } catch (err) {
        alert('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const handleClearConfirm = () => {
    if (
      window.confirm(
        'Are you sure you want to permanently CLEAR ALL DATA (all students, classes, subjects, and assessment marks)? This cannot be undone unless you have a backup.'
      )
    ) {
      onClearAllData();
      showNotification('All portal data has been cleared.');
    }
  };

  const handleResetConfirm = () => {
    if (
      window.confirm(
        'Load default sample demonstration data (classes, curriculum, students, and assessment scores)?'
      )
    ) {
      onResetAllData();
      showNotification('Sample demo dataset loaded.');
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-600" />
            Portal Settings & School Configuration
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure school identification, grading boundaries, active term/session, and data backups.
          </p>
        </div>
      </div>

      {notification && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2.5 rounded-lg flex items-center gap-2 text-xs font-medium">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {/* Grid: School Info + Grading Scheme */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* School Profile Form */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
            <School className="w-4 h-4 text-indigo-600" />
            School Identity & Report Header
          </h3>

          <form onSubmit={handleProfileSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">
                School Full Name *
              </label>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">
                School Motto / Slogan
              </label>
              <input
                type="text"
                value={profileForm.motto}
                onChange={(e) => setProfileForm({ ...profileForm, motto: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">
                School Address
              </label>
              <input
                type="text"
                value={profileForm.address}
                onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Contact Phone(s)
                </label>
                <input
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Official Email
                </label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Current Term
                </label>
                <select
                  value={profileForm.currentTerm}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      currentTerm: e.target.value as any,
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="First Term">First Term</option>
                  <option value="Second Term">Second Term</option>
                  <option value="Third Term">Third Term</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Academic Session
                </label>
                <input
                  type="text"
                  value={profileForm.session}
                  onChange={(e) => setProfileForm({ ...profileForm, session: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  placeholder="e.g. 2025/2026"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Principal / Head Name
                </label>
                <input
                  type="text"
                  value={profileForm.principalName}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, principalName: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Next Term Resumption
                </label>
                <input
                  type="text"
                  value={profileForm.nextTermBegins}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, nextTermBegins: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  placeholder="e.g. 12th January, 2026"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition-colors shadow-xs flex items-center justify-center gap-2 mt-2"
            >
              <Save className="w-4 h-4" />
              <span>Save School Profile</span>
            </button>
          </form>
        </div>

        {/* Right Col: Grading Scale & Backup/Reset */}
        <div className="space-y-6">
          {/* Grading Scale */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-600" />
                Grading System Scale Key
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100/80 border-b border-slate-200 font-bold text-slate-700 uppercase">
                    <th className="py-2 px-2">Grade</th>
                    <th className="py-2 px-2">Score Range</th>
                    <th className="py-2 px-2">Remark</th>
                    <th className="py-2 px-2 text-center">GPA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {scaleForm.map((item) => (
                    <tr key={item.grade} className="hover:bg-slate-50">
                      <td className="py-1.5 px-2 font-bold text-slate-900">{item.grade}</td>
                      <td className="py-1.5 px-2 font-mono text-slate-700">
                        {item.min}% — {item.max}%
                      </td>
                      <td className="py-1.5 px-2 text-slate-700">{item.remark}</td>
                      <td className="py-1.5 px-2 text-center font-mono text-slate-500">
                        {item.gpa.toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500 mt-3">
              Standard 9-point WAEC / National curriculum grading scale.
            </p>
          </div>

          {/* Backup & System Data Management */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Backup, Restore & Demo Data
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <button
                onClick={handleExportBackup}
                className="flex items-center justify-center gap-2 p-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg transition-colors border border-slate-200"
              >
                <Download className="w-4 h-4" />
                <span>Export Portal Data JSON</span>
              </button>

              <label className="flex items-center justify-center gap-2 p-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg transition-colors border border-slate-200 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>Import JSON Backup</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </label>
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-2">
              <button
                type="button"
                onClick={handleResetConfirm}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors border border-slate-300"
              >
                <RotateCcw className="w-4 h-4 text-indigo-600" />
                <span>Load Sample Demonstration Data</span>
              </button>

              <button
                type="button"
                onClick={handleClearConfirm}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-lg transition-colors border border-rose-300"
              >
                <Trash2 className="w-4 h-4 text-rose-600" />
                <span>Clear All Data (Wipe All Records)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
