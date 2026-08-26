import React from 'react';
import {
  Users,
  BookOpen,
  School,
  FileSpreadsheet,
  Printer,
  Award,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  ClassLevel,
  Subject,
  Student,
  AssessmentScore,
  SchoolProfile,
  GradeScaleItem,
} from '../types';
import { calculateTotalScore, evaluateGrade } from '../utils/storage';

interface DashboardProps {
  classes: ClassLevel[];
  subjects: Subject[];
  students: Student[];
  scores: AssessmentScore[];
  schoolProfile: SchoolProfile;
  gradingScale: GradeScaleItem[];
  onNavigate: (tab: 'dashboard' | 'scores' | 'reports' | 'students' | 'classes-subjects' | 'settings') => void;
  onSelectStudentForReport: (studentId: string) => void;
  onSelectClassSubjectForScore: (classId: string, subjectId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  classes,
  subjects,
  students,
  scores,
  schoolProfile,
  gradingScale,
  onNavigate,
  onSelectStudentForReport,
  onSelectClassSubjectForScore,
}) => {
  const totalStudents = students.length;
  const totalClasses = classes.length;
  const totalSubjects = subjects.length;

  // Expected scores count = totalStudents * totalSubjects
  const expectedScoresCount = totalStudents * totalSubjects;
  const filledScoresCount = scores.filter(
    (sc) => (sc.ca1 > 0 || sc.ca2 > 0 || sc.midterm > 0 || sc.exam > 0)
  ).length;

  const completionPercentage =
    expectedScoresCount > 0
      ? Math.min(100, Math.round((filledScoresCount / expectedScoresCount) * 100))
      : 0;

  // Calculate top performers
  const studentPerformance = students.map((std) => {
    const studentScores = scores.filter((sc) => sc.studentId === std.id);
    let total = 0;
    studentScores.forEach((sc) => {
      total += calculateTotalScore(sc);
    });
    const count = studentScores.length || 1;
    const avg = Math.round((total / count) * 10) / 10;
    const className = classes.find((c) => c.id === std.classId)?.name || 'Class';
    const gradeInfo = evaluateGrade(avg, gradingScale);
    return {
      student: std,
      className,
      total,
      average: avg,
      grade: gradeInfo.grade,
      remark: gradeInfo.remark,
      badgeColor: gradeInfo.badgeColor,
    };
  });

  const topStudents = [...studentPerformance].sort((a, b) => b.average - a.average).slice(0, 5);

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-xl p-6 shadow-sm border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {schoolProfile.session} Academic Session
            </span>
            <span className="text-xs text-slate-400">• {schoolProfile.currentTerm}</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Welcome to {schoolProfile.name} Reporting Portal
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Input continuous assessment (CA1: 10, CA2: 10, Midterm: 20) and Exam (60) marks, compute weighted grades automatically, and generate ready-to-print official terminal report cards.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            id="dashboard-btn-scores"
            onClick={() => onNavigate('scores')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-sm"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Enter Scores</span>
          </button>
          <button
            id="dashboard-btn-reports"
            onClick={() => onNavigate('reports')}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report Cards</span>
          </button>
        </div>
      </div>

      {/* Assessment Weights Explanation Strip */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Configured Assessment Scheme Breakdown (Total: 100 Marks)
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">Standard Grading Protocol</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 flex flex-col">
            <span className="text-xs text-slate-500 font-medium">Continuous Assessment 1</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-bold text-indigo-700">CA 1</span>
              <span className="text-xs font-semibold text-slate-600">/ 10 Marks</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1">10% Weight</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 flex flex-col">
            <span className="text-xs text-slate-500 font-medium">Continuous Assessment 2</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-bold text-teal-700">CA 2</span>
              <span className="text-xs font-semibold text-slate-600">/ 10 Marks</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1">10% Weight</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 flex flex-col">
            <span className="text-xs text-slate-500 font-medium">Midterm Test</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-bold text-amber-700">Midterm</span>
              <span className="text-xs font-semibold text-slate-600">/ 20 Marks</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1">20% Weight</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 flex flex-col">
            <span className="text-xs text-slate-500 font-medium">Terminal Examination</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-bold text-rose-700">Exam</span>
              <span className="text-xs font-semibold text-slate-600">/ 60 Marks</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1">60% Weight</span>
          </div>
        </div>
      </div>

      {/* Key Metric Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Enrolled Students</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{totalStudents}</p>
            <button
              onClick={() => onNavigate('students')}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-medium mt-2 inline-flex items-center gap-1"
            >
              Manage roster <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Classes</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{totalClasses}</p>
            <button
              onClick={() => onNavigate('classes-subjects')}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-medium mt-2 inline-flex items-center gap-1"
            >
              View classes <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <School className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Taught Subjects</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{totalSubjects}</p>
            <button
              onClick={() => onNavigate('classes-subjects')}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-medium mt-2 inline-flex items-center gap-1"
            >
              View curriculum <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Score Recording</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{completionPercentage}%</p>
            <div className="w-24 bg-slate-200 rounded-full h-1.5 mt-2">
              <div
                className="bg-indigo-600 h-1.5 rounded-full"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Two Column Grid: Top Students & Classes Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 cols: Top Performers */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold text-slate-900 text-base">Top Academic Performers</h3>
              </div>
              <button
                onClick={() => onNavigate('reports')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
              >
                View all reports <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                    <th className="pb-2.5 pl-2">Rank</th>
                    <th className="pb-2.5">Student Name</th>
                    <th className="pb-2.5">Class</th>
                    <th className="pb-2.5 text-center">Avg. Score</th>
                    <th className="pb-2.5 text-center">Grade</th>
                    <th className="pb-2.5 text-right pr-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {topStudents.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-xs text-slate-400">
                        No student performance records found yet. Enroll students and enter assessment marks to view ranking.
                      </td>
                    </tr>
                  ) : (
                    topStudents.map((item, idx) => (
                      <tr key={item.student.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 pl-2 font-bold text-slate-700">
                          <span
                            className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                              idx === 0
                                ? 'bg-amber-100 text-amber-800 ring-1 ring-amber-300'
                                : idx === 1
                                ? 'bg-slate-200 text-slate-700'
                                : idx === 2
                                ? 'bg-orange-100 text-orange-800'
                                : 'text-slate-500'
                            }`}
                          >
                            {idx + 1}
                          </span>
                        </td>
                        <td className="py-3 font-semibold text-slate-900">
                          <div>
                            <span>{item.student.fullName}</span>
                            <span className="block text-xs font-normal text-slate-400">
                              {item.student.admissionNo}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 text-slate-600 text-xs">{item.className}</td>
                        <td className="py-3 text-center font-bold text-slate-900">
                          {item.average}%
                        </td>
                        <td className="py-3 text-center">
                          <span
                            className={`inline-block px-2 py-0.5 text-xs font-bold rounded-md border ${item.badgeColor}`}
                          >
                            {item.grade}
                          </span>
                        </td>
                        <td className="py-3 text-right pr-2">
                          <button
                            onClick={() => onSelectStudentForReport(item.student.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded transition-colors"
                          >
                            <Printer className="w-3 h-3" />
                            <span>Report</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right col: Classes Quick Links */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <School className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-base">Classes & Gradebooks</h3>
              </div>
            </div>

            <div className="space-y-3">
              {classes.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-lg">
                  No classes created yet. Add class arms to organize students and gradebooks.
                </div>
              ) : (
                classes.map((cls) => {
                  const classStudentCount = students.filter((s) => s.classId === cls.id).length;
                  return (
                    <div
                      key={cls.id}
                      className="p-3 rounded-lg border border-slate-200 hover:border-indigo-300 transition-colors bg-slate-50/50"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{cls.name}</h4>
                          <p className="text-xs text-slate-500">
                            Teacher: {cls.classTeacher || 'Unassigned'} • {classStudentCount} Students
                          </p>
                        </div>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                          {cls.code}
                        </span>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
                        <button
                          onClick={() => {
                            const firstSubject = subjects[0]?.id || '';
                            onSelectClassSubjectForScore(cls.id, firstSubject);
                          }}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5" />
                          <span>Input Scores</span>
                        </button>
                        <button
                          onClick={() => {
                            onNavigate('reports');
                          }}
                          className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Batch Print</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <button
              onClick={() => onNavigate('classes-subjects')}
              className="w-full py-2 text-center text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Manage Classes & Curriculum
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
