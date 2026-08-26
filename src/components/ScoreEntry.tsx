import React, { useState, useEffect, useId } from 'react';
import {
  FileSpreadsheet,
  Save,
  CheckCircle,
  AlertCircle,
  Users,
  BookOpen,
  ArrowRight,
  Printer,
  Sparkles,
  Search,
  Filter,
  Download,
  RotateCcw,
} from 'lucide-react';
import {
  ClassLevel,
  Subject,
  Student,
  AssessmentScore,
  GradeScaleItem,
} from '../types';
import { calculateTotalScore, evaluateGrade } from '../utils/storage';

interface ScoreEntryProps {
  classes: ClassLevel[];
  subjects: Subject[];
  students: Student[];
  scores: AssessmentScore[];
  gradingScale: GradeScaleItem[];
  onSaveScores: (scores: AssessmentScore[]) => void;
  onNavigateToReport: (studentId: string) => void;
  initialClassId?: string;
  initialSubjectId?: string;
}

export const ScoreEntry: React.FC<ScoreEntryProps> = ({
  classes,
  subjects,
  students,
  scores,
  gradingScale,
  onSaveScores,
  onNavigateToReport,
  initialClassId,
  initialSubjectId,
}) => {
  // Mode: 'class-subject' (matrix for whole class) or 'student-centric' (all subjects for one student)
  const [entryMode, setEntryMode] = useState<'class-subject' | 'student-centric'>('class-subject');

  const [selectedClassId, setSelectedClassId] = useState<string>(
    initialClassId || classes[0]?.id || ''
  );
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    initialSubjectId || subjects[0]?.id || ''
  );
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    students[0]?.id || ''
  );

  const [searchFilter, setSearchFilter] = useState('');
  const [localScores, setLocalScores] = useState<AssessmentScore[]>(scores);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Synchronize when outer scores update
  useEffect(() => {
    setLocalScores(scores);
  }, [scores]);

  useEffect(() => {
    if (initialClassId) setSelectedClassId(initialClassId);
    if (initialSubjectId) setSelectedSubjectId(initialSubjectId);
  }, [initialClassId, initialSubjectId]);

  // Filter students for selected class
  const classStudents = students.filter((s) => s.classId === selectedClassId);
  const currentClass = classes.find((c) => c.id === selectedClassId);
  const currentSubject = subjects.find((s) => s.id === selectedSubjectId);
  const currentStudent = students.find((s) => s.id === selectedStudentId);

  // Helper to get or create score item
  const getScoreItem = (studentId: string, subjectId: string, classId: string): AssessmentScore => {
    const existing = localScores.find(
      (sc) => sc.studentId === studentId && sc.subjectId === subjectId
    );
    if (existing) return existing;
    return {
      id: `sc-${studentId}-${subjectId}`,
      studentId,
      subjectId,
      classId,
      ca1: 0,
      ca2: 0,
      midterm: 0,
      exam: 0,
    };
  };

  const handleScoreChange = (
    studentId: string,
    subjectId: string,
    classId: string,
    field: 'ca1' | 'ca2' | 'midterm' | 'exam',
    valueStr: string
  ) => {
    let val = valueStr === '' ? 0 : parseFloat(valueStr);
    if (isNaN(val)) val = 0;

    // Boundary rules
    if (field === 'ca1' || field === 'ca2') {
      val = Math.max(0, Math.min(10, val));
    } else if (field === 'midterm') {
      val = Math.max(0, Math.min(20, val));
    } else if (field === 'exam') {
      val = Math.max(0, Math.min(60, val));
    }

    setLocalScores((prev) => {
      const index = prev.findIndex(
        (sc) => sc.studentId === studentId && sc.subjectId === subjectId
      );
      if (index >= 0) {
        const updated = [...prev];
        updated[index] = {
          ...updated[index],
          [field]: val,
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            id: `sc-${studentId}-${subjectId}`,
            studentId,
            subjectId,
            classId,
            ca1: field === 'ca1' ? val : 0,
            ca2: field === 'ca2' ? val : 0,
            midterm: field === 'midterm' ? val : 0,
            exam: field === 'exam' ? val : 0,
          },
        ];
      }
    });

    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    onSaveScores(localScores);
    setHasUnsavedChanges(false);
    setSaveToast('Assessment marks saved successfully!');
    setTimeout(() => setSaveToast(null), 3000);
  };

  // Quick fill sample scores for empty entries in current view
  const handleQuickFill = () => {
    if (entryMode === 'class-subject') {
      classStudents.forEach((std) => {
        const item = getScoreItem(std.id, selectedSubjectId, selectedClassId);
        if (item.ca1 === 0 && item.ca2 === 0 && item.midterm === 0 && item.exam === 0) {
          handleScoreChange(std.id, selectedSubjectId, selectedClassId, 'ca1', '8');
          handleScoreChange(std.id, selectedSubjectId, selectedClassId, 'ca2', '8');
          handleScoreChange(std.id, selectedSubjectId, selectedClassId, 'midterm', '16');
          handleScoreChange(std.id, selectedSubjectId, selectedClassId, 'exam', '45');
        }
      });
    } else if (entryMode === 'student-centric' && currentStudent) {
      subjects.forEach((subj) => {
        const item = getScoreItem(currentStudent.id, subj.id, currentStudent.classId);
        if (item.ca1 === 0 && item.ca2 === 0 && item.midterm === 0 && item.exam === 0) {
          handleScoreChange(currentStudent.id, subj.id, currentStudent.classId, 'ca1', '8');
          handleScoreChange(currentStudent.id, subj.id, currentStudent.classId, 'ca2', '8');
          handleScoreChange(currentStudent.id, subj.id, currentStudent.classId, 'midterm', '15');
          handleScoreChange(currentStudent.id, subj.id, currentStudent.classId, 'exam', '48');
        }
      });
    }
  };

  // Export current class-subject sheet as CSV
  const handleExportCSV = () => {
    if (entryMode === 'class-subject') {
      const headers = ['Admission No', 'Student Name', 'Class', 'Subject', 'CA1 (10)', 'CA2 (10)', 'Midterm (20)', 'Exam (60)', 'Total (100)', 'Grade', 'Remark'];
      const rows = classStudents.map((std) => {
        const item = getScoreItem(std.id, selectedSubjectId, selectedClassId);
        const total = calculateTotalScore(item);
        const gradeInfo = evaluateGrade(total, gradingScale);
        return [
          `"${std.admissionNo}"`,
          `"${std.fullName}"`,
          `"${currentClass?.name || ''}"`,
          `"${currentSubject?.name || ''}"`,
          item.ca1,
          item.ca2,
          item.midterm,
          item.exam,
          total,
          `"${gradeInfo.grade}"`,
          `"${gradeInfo.remark}"`,
        ].join(',');
      });

      const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute(
        'download',
        `ScoreSheet_${currentClass?.code || 'Class'}_${currentSubject?.code || 'Subject'}.csv`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Filter students by search term
  const displayedStudents = classStudents.filter((s) => {
    if (!searchFilter.trim()) return true;
    const term = searchFilter.toLowerCase();
    return (
      s.fullName.toLowerCase().includes(term) ||
      s.admissionNo.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header with Mode Selector and Action Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-indigo-600" />
            Assessment Score & Grade Recording
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Input continuous assessments (CA1, CA2), Midterm test, and final examination marks.
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-2.5">
          {/* Mode Switch */}
          <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setEntryMode('class-subject')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                entryMode === 'class-subject'
                  ? 'bg-white text-indigo-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Class Gradebook
            </button>
            <button
              onClick={() => setEntryMode('student-centric')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                entryMode === 'student-centric'
                  ? 'bg-white text-indigo-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Student Single View
            </button>
          </div>

          <button
            id="save-scores-top-btn"
            onClick={handleSave}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-colors shadow-sm ${
              hasUnsavedChanges
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white animate-pulse'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            <Save className="w-4 h-4" />
            <span>{hasUnsavedChanges ? 'Save Unsaved Changes' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {/* Save Success Toast */}
      {saveToast && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-lg flex items-center justify-between text-sm shadow-sm animate-fade-in">
          <div className="flex items-center gap-2 font-medium">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{saveToast}</span>
          </div>
          <button
            onClick={() => setSaveToast(null)}
            className="text-xs text-emerald-700 hover:text-emerald-900 font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Mode 1: Class-Subject Matrix View */}
      {entryMode === 'class-subject' && (
        <div className="space-y-4">
          {/* Filter / Selector Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Select Class
              </label>
              <select
                id="select-class-filter"
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({students.filter((s) => s.classId === c.id).length} students)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Select Subject
              </label>
              <select
                id="select-subject-filter"
                value={selectedSubjectId}
                onChange={(e) => setSelectedSubjectId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.code}) - {s.category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Search Students
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter name or ID..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg pl-9 pr-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-end gap-2">
              <button
                onClick={handleQuickFill}
                title="Fill unpopulated score cells with realistic baseline values"
                className="w-full inline-flex items-center justify-center gap-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors border border-slate-200"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Quick Fill</span>
              </button>
              <button
                onClick={handleExportCSV}
                title="Export this subject gradebook as a CSV spreadsheet"
                className="inline-flex items-center justify-center p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors border border-slate-200"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Assessment Scheme Guide Reminder */}
          <div className="bg-indigo-50/70 border border-indigo-100 rounded-lg px-4 py-2.5 text-xs text-indigo-900 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="font-bold">Scoring Limits:</span>
              <span>First CA (10 max)</span> • <span>Second CA (10 max)</span> • <span>Midterm (20 max)</span> • <span>Exam (60 max)</span> = <span>Total (100 max)</span>
            </div>
            <span className="text-indigo-700 font-medium">Auto-computed grades update in real-time</span>
          </div>

          {/* Gradebook Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-100/80 border-b border-slate-200 text-xs font-bold text-slate-700 uppercase">
                    <th className="py-3.5 pl-4 w-12 text-center">#</th>
                    <th className="py-3.5 px-3 min-w-[180px]">Student Name</th>
                    <th className="py-3.5 px-3 w-28 text-center bg-indigo-50/50">
                      CA 1 <span className="block text-[10px] font-normal text-slate-500">(Max 10)</span>
                    </th>
                    <th className="py-3.5 px-3 w-28 text-center bg-teal-50/50">
                      CA 2 <span className="block text-[10px] font-normal text-slate-500">(Max 10)</span>
                    </th>
                    <th className="py-3.5 px-3 w-28 text-center bg-amber-50/50">
                      Midterm <span className="block text-[10px] font-normal text-slate-500">(Max 20)</span>
                    </th>
                    <th className="py-3.5 px-3 w-28 text-center bg-rose-50/50">
                      Exam <span className="block text-[10px] font-normal text-slate-500">(Max 60)</span>
                    </th>
                    <th className="py-3.5 px-3 w-24 text-center font-bold">
                      Total <span className="block text-[10px] font-normal text-slate-500">(100)</span>
                    </th>
                    <th className="py-3.5 px-3 w-20 text-center">Grade</th>
                    <th className="py-3.5 px-3 w-28 text-center">Remark</th>
                    <th className="py-3.5 pr-4 text-right">Report Card</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {displayedStudents.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-12 text-center text-slate-400">
                        No students found matching current class and filters.
                      </td>
                    </tr>
                  ) : (
                    displayedStudents.map((std, idx) => {
                      const item = getScoreItem(std.id, selectedSubjectId, selectedClassId);
                      const total = calculateTotalScore(item);
                      const gradeInfo = evaluateGrade(total, gradingScale);

                      return (
                        <tr
                          key={std.id}
                          className="hover:bg-slate-50/80 transition-colors focus-within:bg-indigo-50/30"
                        >
                          <td className="py-3 pl-4 text-center text-xs font-semibold text-slate-400">
                            {idx + 1}
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-semibold text-slate-900">{std.fullName}</div>
                            <div className="text-xs text-slate-400 font-mono">{std.admissionNo}</div>
                          </td>

                          {/* CA 1 (Max 10) */}
                          <td className="py-2.5 px-2 text-center bg-indigo-50/20">
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.5"
                              value={item.ca1 === 0 ? '' : item.ca1}
                              placeholder="0"
                              onChange={(e) =>
                                handleScoreChange(
                                  std.id,
                                  selectedSubjectId,
                                  selectedClassId,
                                  'ca1',
                                  e.target.value
                                )
                              }
                              className="w-18 text-center font-bold text-slate-800 bg-white border border-slate-300 rounded-md py-1.5 px-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                          </td>

                          {/* CA 2 (Max 10) */}
                          <td className="py-2.5 px-2 text-center bg-teal-50/20">
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.5"
                              value={item.ca2 === 0 ? '' : item.ca2}
                              placeholder="0"
                              onChange={(e) =>
                                handleScoreChange(
                                  std.id,
                                  selectedSubjectId,
                                  selectedClassId,
                                  'ca2',
                                  e.target.value
                                )
                              }
                              className="w-18 text-center font-bold text-slate-800 bg-white border border-slate-300 rounded-md py-1.5 px-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                          </td>

                          {/* Midterm (Max 20) */}
                          <td className="py-2.5 px-2 text-center bg-amber-50/20">
                            <input
                              type="number"
                              min="0"
                              max="20"
                              step="0.5"
                              value={item.midterm === 0 ? '' : item.midterm}
                              placeholder="0"
                              onChange={(e) =>
                                handleScoreChange(
                                  std.id,
                                  selectedSubjectId,
                                  selectedClassId,
                                  'midterm',
                                  e.target.value
                                )
                              }
                              className="w-18 text-center font-bold text-slate-800 bg-white border border-slate-300 rounded-md py-1.5 px-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                          </td>

                          {/* Exam (Max 60) */}
                          <td className="py-2.5 px-2 text-center bg-rose-50/20">
                            <input
                              type="number"
                              min="0"
                              max="60"
                              step="0.5"
                              value={item.exam === 0 ? '' : item.exam}
                              placeholder="0"
                              onChange={(e) =>
                                handleScoreChange(
                                  std.id,
                                  selectedSubjectId,
                                  selectedClassId,
                                  'exam',
                                  e.target.value
                                )
                              }
                              className="w-18 text-center font-bold text-slate-800 bg-white border border-slate-300 rounded-md py-1.5 px-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                          </td>

                          {/* Total */}
                          <td className="py-3 px-3 text-center">
                            <span className="font-extrabold text-sm text-slate-900">
                              {total}
                            </span>
                          </td>

                          {/* Grade */}
                          <td className="py-3 px-3 text-center">
                            <span
                              className={`inline-block px-2 py-0.5 text-xs font-bold rounded border ${gradeInfo.badgeColor}`}
                            >
                              {gradeInfo.grade}
                            </span>
                          </td>

                          {/* Remark */}
                          <td className="py-3 px-3 text-center text-xs font-medium text-slate-600">
                            {gradeInfo.remark}
                          </td>

                          {/* Action */}
                          <td className="py-3 pr-4 text-right">
                            <button
                              onClick={() => onNavigateToReport(std.id)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded transition-colors"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>View Report</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-50 px-4 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>
                Showing {displayedStudents.length} student(s) in {currentClass?.name} for{' '}
                {currentSubject?.name}
              </span>
              <button
                onClick={handleSave}
                className="font-bold text-indigo-600 hover:text-indigo-800"
              >
                Save all records
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Student-Centric Single View */}
      {entryMode === 'student-centric' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="w-full sm:w-1/2">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Select Student
              </label>
              <select
                id="select-single-student"
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              >
                {students.map((s) => {
                  const sClass = classes.find((c) => c.id === s.classId)?.code || 'Class';
                  return (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.admissionNo}) — {sClass}
                    </option>
                  );
                })}
              </select>
            </div>

            {currentStudent && (
              <div className="flex items-center gap-3">
                <button
                  onClick={handleQuickFill}
                  className="inline-flex items-center gap-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors border border-slate-200"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Fill Empty Subjects</span>
                </button>

                <button
                  onClick={() => onNavigateToReport(currentStudent.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Student Report Card</span>
                </button>
              </div>
            )}
          </div>

          {currentStudent && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-base text-white">{currentStudent.fullName}</h3>
                  <p className="text-xs text-slate-300">
                    Admission No: {currentStudent.admissionNo} • Class:{' '}
                    {classes.find((c) => c.id === currentStudent.classId)?.name}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-300 uppercase font-semibold">Total Subjects</span>
                  <p className="text-base font-bold text-indigo-300">{subjects.length} Enrolled</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-slate-100/80 border-b border-slate-200 text-xs font-bold text-slate-700 uppercase">
                      <th className="py-3.5 pl-4 w-12 text-center">#</th>
                      <th className="py-3.5 px-3 min-w-[180px]">Subject Name</th>
                      <th className="py-3.5 px-3 w-28 text-center bg-indigo-50/50">
                        CA 1 (10)
                      </th>
                      <th className="py-3.5 px-3 w-28 text-center bg-teal-50/50">
                        CA 2 (10)
                      </th>
                      <th className="py-3.5 px-3 w-28 text-center bg-amber-50/50">
                        Midterm (20)
                      </th>
                      <th className="py-3.5 px-3 w-28 text-center bg-rose-50/50">
                        Exam (60)
                      </th>
                      <th className="py-3.5 px-3 w-24 text-center font-bold">Total (100)</th>
                      <th className="py-3.5 px-3 w-20 text-center">Grade</th>
                      <th className="py-3.5 pr-4 text-center">Remark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {subjects.map((subj, idx) => {
                      const item = getScoreItem(
                        currentStudent.id,
                        subj.id,
                        currentStudent.classId
                      );
                      const total = calculateTotalScore(item);
                      const gradeInfo = evaluateGrade(total, gradingScale);

                      return (
                        <tr key={subj.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 pl-4 text-center text-xs font-semibold text-slate-400">
                            {idx + 1}
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-semibold text-slate-900">{subj.name}</div>
                            <div className="text-xs text-slate-400 font-mono">
                              {subj.code} • {subj.category}
                            </div>
                          </td>

                          {/* CA 1 */}
                          <td className="py-2.5 px-2 text-center bg-indigo-50/20">
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.5"
                              value={item.ca1 === 0 ? '' : item.ca1}
                              placeholder="0"
                              onChange={(e) =>
                                handleScoreChange(
                                  currentStudent.id,
                                  subj.id,
                                  currentStudent.classId,
                                  'ca1',
                                  e.target.value
                                )
                              }
                              className="w-18 text-center font-bold text-slate-800 bg-white border border-slate-300 rounded-md py-1.5 px-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                          </td>

                          {/* CA 2 */}
                          <td className="py-2.5 px-2 text-center bg-teal-50/20">
                            <input
                              type="number"
                              min="0"
                              max="10"
                              step="0.5"
                              value={item.ca2 === 0 ? '' : item.ca2}
                              placeholder="0"
                              onChange={(e) =>
                                handleScoreChange(
                                  currentStudent.id,
                                  subj.id,
                                  currentStudent.classId,
                                  'ca2',
                                  e.target.value
                                )
                              }
                              className="w-18 text-center font-bold text-slate-800 bg-white border border-slate-300 rounded-md py-1.5 px-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                          </td>

                          {/* Midterm */}
                          <td className="py-2.5 px-2 text-center bg-amber-50/20">
                            <input
                              type="number"
                              min="0"
                              max="20"
                              step="0.5"
                              value={item.midterm === 0 ? '' : item.midterm}
                              placeholder="0"
                              onChange={(e) =>
                                handleScoreChange(
                                  currentStudent.id,
                                  subj.id,
                                  currentStudent.classId,
                                  'midterm',
                                  e.target.value
                                )
                              }
                              className="w-18 text-center font-bold text-slate-800 bg-white border border-slate-300 rounded-md py-1.5 px-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                          </td>

                          {/* Exam */}
                          <td className="py-2.5 px-2 text-center bg-rose-50/20">
                            <input
                              type="number"
                              min="0"
                              max="60"
                              step="0.5"
                              value={item.exam === 0 ? '' : item.exam}
                              placeholder="0"
                              onChange={(e) =>
                                handleScoreChange(
                                  currentStudent.id,
                                  subj.id,
                                  currentStudent.classId,
                                  'exam',
                                  e.target.value
                                )
                              }
                              className="w-18 text-center font-bold text-slate-800 bg-white border border-slate-300 rounded-md py-1.5 px-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            />
                          </td>

                          {/* Total */}
                          <td className="py-3 px-3 text-center">
                            <span className="font-extrabold text-sm text-slate-900">{total}</span>
                          </td>

                          {/* Grade */}
                          <td className="py-3 px-3 text-center">
                            <span
                              className={`inline-block px-2 py-0.5 text-xs font-bold rounded border ${gradeInfo.badgeColor}`}
                            >
                              {gradeInfo.grade}
                            </span>
                          </td>

                          {/* Remark */}
                          <td className="py-3 pr-4 text-center text-xs font-medium text-slate-600">
                            {gradeInfo.remark}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
