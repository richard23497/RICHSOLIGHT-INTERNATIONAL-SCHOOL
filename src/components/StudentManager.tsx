import React, { useState } from 'react';
import {
  Users,
  Plus,
  Search,
  Filter,
  Trash2,
  Edit2,
  CheckCircle,
  FileSpreadsheet,
  Printer,
  Calendar,
  Phone,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Student, ClassLevel, Subject, AssessmentScore } from '../types';

interface StudentManagerProps {
  students: Student[];
  classes: ClassLevel[];
  subjects: Subject[];
  scores: AssessmentScore[];
  onSaveStudents: (students: Student[]) => void;
  onNavigateToScores: (classId: string, studentId: string) => void;
  onNavigateToReport: (studentId: string) => void;
}

export const StudentManager: React.FC<StudentManagerProps> = ({
  students,
  classes,
  subjects,
  scores,
  onSaveStudents,
  onNavigateToScores,
  onNavigateToReport,
}) => {
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [admissionNo, setAdmissionNo] = useState('');
  const [classId, setClassId] = useState(classes[0]?.id || '');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [dateOfBirth, setDateOfBirth] = useState('2010-01-01');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [address, setAddress] = useState('');
  const [daysPresent, setDaysPresent] = useState('63');
  const [daysAbsent, setDaysAbsent] = useState('2');

  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleOpenAdd = () => {
    if (classes.length === 0) {
      alert('Please create at least one class in "Classes & Curriculum" before adding students.');
      return;
    }
    setEditingStudentId(null);
    setFullName('');
    // Auto generate admission number
    const count = students.length + 1;
    const pad = count < 10 ? `00${count}` : count < 100 ? `0${count}` : `${count}`;
    setAdmissionNo(`KIC/2025/${pad}`);
    setClassId(selectedClassFilter !== 'all' ? selectedClassFilter : classes[0]?.id || '');
    setGender('Male');
    setDateOfBirth('2010-05-15');
    setGuardianName('');
    setGuardianPhone('');
    setAddress('');
    setDaysPresent('63');
    setDaysAbsent('2');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (student: Student) => {
    setEditingStudentId(student.id);
    setFullName(student.fullName);
    setAdmissionNo(student.admissionNo);
    setClassId(student.classId);
    setGender(student.gender);
    setDateOfBirth(student.dateOfBirth || '2010-01-01');
    setGuardianName(student.guardianName || '');
    setGuardianPhone(student.guardianPhone || '');
    setAddress(student.address || '');
    setDaysPresent((student.daysPresent ?? 63).toString());
    setDaysAbsent((student.daysAbsent ?? 2).toString());
    setIsModalOpen(true);
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !admissionNo.trim() || !classId) return;

    if (editingStudentId) {
      const updated = students.map((s) =>
        s.id === editingStudentId
          ? {
              ...s,
              fullName: fullName.trim(),
              admissionNo: admissionNo.trim(),
              classId,
              gender,
              dateOfBirth,
              guardianName: guardianName.trim(),
              guardianPhone: guardianPhone.trim(),
              address: address.trim(),
              daysPresent: parseInt(daysPresent) || 60,
              daysAbsent: parseInt(daysAbsent) || 0,
            }
          : s
      );
      onSaveStudents(updated);
      showToast('Student details updated.');
    } else {
      const newStudent: Student = {
        id: `std-${Date.now()}`,
        fullName: fullName.trim(),
        admissionNo: admissionNo.trim(),
        classId,
        gender,
        dateOfBirth,
        guardianName: guardianName.trim(),
        guardianPhone: guardianPhone.trim(),
        address: address.trim(),
        daysPresent: parseInt(daysPresent) || 63,
        daysAbsent: parseInt(daysAbsent) || 2,
      };
      onSaveStudents([...students, newStudent]);
      showToast('New student enrolled successfully!');
    }

    setIsModalOpen(false);
  };

  const handleDeleteStudent = (id: string) => {
    if (!window.confirm('Are you sure you want to delete this student and their records?')) return;
    onSaveStudents(students.filter((s) => s.id !== id));
    showToast('Student deleted.');
  };

  // Filtering
  const filteredStudents = students.filter((s) => {
    const matchesClass = selectedClassFilter === 'all' || s.classId === selectedClassFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.admissionNo.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesClass && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-600" />
            Students Roster & Enrollment
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage student registrations, admission IDs, class placements, and individual report links.
          </p>
        </div>

        <button
          id="btn-add-student"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Student</span>
        </button>
      </div>

      {toast && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2.5 rounded-lg flex items-center gap-2 text-xs font-medium">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by student name or admission no..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <select
            value={selectedClassFilter}
            onChange={(e) => setSelectedClassFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="all">All Classes ({students.length} students)</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({students.filter((s) => s.classId === c.id).length})
              </option>
            ))}
          </select>
        </div>

        <div className="text-right flex items-center justify-end text-xs font-medium text-slate-500">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-100/80 border-b border-slate-200 font-bold text-slate-700 uppercase">
                <th className="py-3 px-3 w-12 text-center">#</th>
                <th className="py-3 px-3">Student Name</th>
                <th className="py-3 px-3">Admission No</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Gender</th>
                <th className="py-3 px-3">Guardian Info</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-400">
                    No students found. Click "Add New Student" to enroll.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((std, idx) => {
                  const studentClass = classes.find((c) => c.id === std.classId);
                  return (
                    <tr key={std.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-3 text-center text-slate-400 font-mono">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-slate-900 text-sm">{std.fullName}</div>
                      </td>
                      <td className="py-3 px-3 font-mono font-semibold text-slate-700">
                        {std.admissionNo}
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-semibold text-slate-800">
                          {studentClass?.code || 'Unassigned'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">{std.gender}</td>
                      <td className="py-3 px-3 text-slate-500">
                        <div>{std.guardianName || '—'}</div>
                        {std.guardianPhone && (
                          <div className="text-[10px] text-slate-400 font-mono">{std.guardianPhone}</div>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => onNavigateToReport(std.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded transition-colors"
                            title="Print Report Card"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Report</span>
                          </button>
                          <button
                            onClick={() => handleOpenEdit(std)}
                            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors"
                            title="Edit Student"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteStudent(std.id)}
                            className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded transition-colors"
                            title="Delete Student"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Student Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-lg w-full p-6 text-xs">
            <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600" />
              {editingStudentId ? 'Edit Student Details' : 'Enroll New Student'}
            </h3>

            <form onSubmit={handleSaveStudent} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. David Chukwuma Obi"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Admission Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. KIC/2025/008"
                    value={admissionNo}
                    onChange={(e) => setAdmissionNo(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 text-xs font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Assigned Class *
                  </label>
                  <select
                    value={classId}
                    onChange={(e) => setClassId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Guardian Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Chief & Mrs. Obi"
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Guardian Phone
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. +234 802 334 5566"
                    value={guardianPhone}
                    onChange={(e) => setGuardianPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 text-xs font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Days Present (Term)
                  </label>
                  <input
                    type="number"
                    value={daysPresent}
                    onChange={(e) => setDaysPresent(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Days Absent
                  </label>
                  <input
                    type="number"
                    value={daysAbsent}
                    onChange={(e) => setDaysAbsent(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition-colors shadow-xs"
                >
                  {editingStudentId ? 'Update Student' : 'Enroll Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
