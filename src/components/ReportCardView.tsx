import React, { useState } from 'react';
import {
  Printer,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  CheckCircle2,
  Users,
  Award,
  Calendar,
  Sparkles,
  School,
} from 'lucide-react';
import {
  Student,
  ClassLevel,
  Subject,
  AssessmentScore,
  SchoolProfile,
  GradeScaleItem,
  StudentReportCard,
} from '../types';
import {
  generateStudentReportCard,
  getOrdinalSuffix,
} from '../utils/storage';

interface ReportCardViewProps {
  students: Student[];
  classes: ClassLevel[];
  subjects: Subject[];
  scores: AssessmentScore[];
  schoolProfile: SchoolProfile;
  gradingScale: GradeScaleItem[];
  selectedStudentId?: string;
  onSelectStudent: (id: string) => void;
  onNavigateToScores: () => void;
}

export const ReportCardView: React.FC<ReportCardViewProps> = ({
  students,
  classes,
  subjects,
  scores,
  schoolProfile,
  gradingScale,
  selectedStudentId,
  onSelectStudent,
  onNavigateToScores,
}) => {
  const [selectedClassId, setSelectedClassId] = useState<string>(
    classes[0]?.id || ''
  );
  const [batchPrintMode, setBatchPrintMode] = useState<boolean>(false);

  const activeStudentId = selectedStudentId || students[0]?.id || '';
  const classStudents = students.filter((s) => s.classId === selectedClassId);

  // Generate single report card
  const singleReport = generateStudentReportCard(
    activeStudentId,
    students,
    classes,
    subjects,
    scores,
    schoolProfile,
    gradingScale
  );

  // If in batch mode, generate reports for all students in the selected class
  const batchReports: StudentReportCard[] = classStudents
    .map((st) =>
      generateStudentReportCard(
        st.id,
        students,
        classes,
        subjects,
        scores,
        schoolProfile,
        gradingScale
      )
    )
    .filter((rep): rep is StudentReportCard => rep !== null);

  const handlePrint = () => {
    window.print();
  };

  const handleNextStudent = () => {
    const currentIndex = students.findIndex((s) => s.id === activeStudentId);
    if (currentIndex >= 0 && currentIndex < students.length - 1) {
      onSelectStudent(students[currentIndex + 1].id);
    }
  };

  const handlePrevStudent = () => {
    const currentIndex = students.findIndex((s) => s.id === activeStudentId);
    if (currentIndex > 0) {
      onSelectStudent(students[currentIndex - 1].id);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Action and Control Bar (Hidden when printing) */}
      <div className="no-print bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Printer className="w-5 h-5 text-indigo-600" />
            Official Student Report Card & Print Portal
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Formatted for standard A4 terminal report sheets. Includes CA1, CA2, Midterm, Exam, and behavioral ratings.
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-2.5">
          {/* Batch Print vs Single Student Toggle */}
          <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setBatchPrintMode(false)}
              className={`px-3 py-1.5 rounded-md transition-all ${
                !batchPrintMode
                  ? 'bg-white text-indigo-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Single Student
            </button>
            <button
              onClick={() => setBatchPrintMode(true)}
              className={`px-3 py-1.5 rounded-md transition-all ${
                batchPrintMode
                  ? 'bg-white text-indigo-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Batch Print Class
            </button>
          </div>

          <button
            id="print-report-action-btn"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>{batchPrintMode ? `Print All (${batchReports.length}) in Class` : 'Print Result / Save PDF'}</span>
          </button>
        </div>
      </div>

      {/* Selectors Bar (Hidden when printing) */}
      <div className="no-print bg-white p-4 rounded-xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {!batchPrintMode ? (
          <>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Select Student to View
              </label>
              <select
                id="select-report-student"
                value={activeStudentId}
                onChange={(e) => onSelectStudent(e.target.value)}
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

            <div className="flex items-end gap-2">
              <button
                onClick={handlePrevStudent}
                disabled={students.findIndex((s) => s.id === activeStudentId) <= 0}
                className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 text-xs font-semibold rounded-lg transition-colors border border-slate-200"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev Student</span>
              </button>
              <button
                onClick={handleNextStudent}
                disabled={
                  students.findIndex((s) => s.id === activeStudentId) >= students.length - 1
                }
                className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 text-xs font-semibold rounded-lg transition-colors border border-slate-200"
              >
                <span>Next Student</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-end">
              <button
                onClick={onNavigateToScores}
                className="w-full py-2 px-3 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg border border-indigo-100 text-center transition-colors"
              >
                Edit Student's Assessment Marks
              </button>
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Select Class to Batch Print
              </label>
              <select
                id="select-batch-class"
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
            <div className="flex items-center text-xs text-slate-600 font-medium sm:col-span-2 pt-4">
              <span>
                Batch printing will generate a clean single-page terminal report card for each of the{' '}
                <strong className="text-slate-900">{classStudents.length}</strong> students in this class.
              </span>
            </div>
          </>
        )}
      </div>

      {/* Render Single Report Card or Batch Report Cards */}
      {!batchPrintMode ? (
        singleReport ? (
          <ReportCardSheet report={singleReport} gradingScale={gradingScale} />
        ) : (
          <div className="bg-white p-12 text-center text-slate-500 rounded-xl border border-slate-200">
            No report data available for this student. Please enter scores first.
          </div>
        )
      ) : (
        <div className="space-y-12">
          {batchReports.length === 0 ? (
            <div className="bg-white p-12 text-center text-slate-500 rounded-xl border border-slate-200">
              No students found in this class.
            </div>
          ) : (
            batchReports.map((report) => (
              <div key={report.student.id} className="report-page-break">
                <ReportCardSheet report={report} gradingScale={gradingScale} />
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

/* Individual Report Card Sheet Component (Formatted for standard Paper & Print) */
interface ReportCardSheetProps {
  report: StudentReportCard;
  gradingScale: GradeScaleItem[];
}

const ReportCardSheet: React.FC<ReportCardSheetProps> = ({ report, gradingScale }) => {
  const {
    student,
    className,
    schoolProfile,
    subjects,
    totalScore,
    maxPossibleScore,
    averageScore,
    grade,
    overallRemark,
    positionInClass,
    totalStudentsInClass,
    classAverage,
    attendancePresent,
    attendanceTotal,
    behaviorTraits,
    psychomotorTraits,
    teacherRemark,
    principalRemark,
  } = report;

  return (
    <div className="printable-card max-w-4xl mx-auto bg-white border-2 border-slate-900 rounded-xl p-6 sm:p-8 shadow-md text-slate-900 print:border print:shadow-none print:p-4 print:max-w-none">
      {/* 1. Official School Header */}
      <div className="border-b-2 border-slate-900 pb-4 mb-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo / Crest Badge */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-slate-900 bg-slate-900 text-white flex items-center justify-center font-serif text-2xl font-black shrink-0 shadow-sm print:bg-white print:text-black">
            <span>{schoolProfile.logoText || 'EX'}</span>
          </div>

          {/* School Name and Meta */}
          <div className="text-center flex-1">
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-900 font-serif leading-tight">
              {schoolProfile.name}
            </h1>
            <p className="text-xs italic font-medium text-slate-700 mt-0.5">
              "{schoolProfile.motto}"
            </p>
            <p className="text-[11px] text-slate-600 mt-1">
              {schoolProfile.address}
            </p>
            <p className="text-[10px] text-slate-500 font-mono">
              Tel: {schoolProfile.phone} • Email: {schoolProfile.email}
            </p>
          </div>

          {/* Stamp/Badge Placeholder */}
          <div className="hidden sm:flex flex-col items-center justify-center w-20 h-20 border border-dashed border-slate-400 rounded-lg text-center p-1 shrink-0 text-[10px] text-slate-400 uppercase font-semibold">
            <span>Official Report</span>
            <span className="text-[9px] font-mono text-slate-600">{schoolProfile.session}</span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="mt-3 bg-slate-900 text-white text-center py-1 rounded font-bold uppercase text-xs sm:text-sm tracking-wider print:bg-slate-200 print:text-slate-900">
          STUDENT'S CONTINUOUS ASSESSMENT & TERMINAL REPORT SHEET
        </div>
      </div>

      {/* 2. Student Bio & Class Metadata Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 p-3 rounded-lg border border-slate-300 text-xs mb-4">
        <div>
          <span className="text-slate-500 font-semibold uppercase text-[10px] block">Student Name:</span>
          <span className="font-bold text-slate-900 text-sm">{student.fullName}</span>
        </div>
        <div>
          <span className="text-slate-500 font-semibold uppercase text-[10px] block">Admission No:</span>
          <span className="font-mono font-bold text-slate-800">{student.admissionNo}</span>
        </div>
        <div>
          <span className="text-slate-500 font-semibold uppercase text-[10px] block">Class / Level:</span>
          <span className="font-bold text-slate-900">{className}</span>
        </div>
        <div>
          <span className="text-slate-500 font-semibold uppercase text-[10px] block">Academic Term:</span>
          <span className="font-bold text-slate-900">
            {schoolProfile.currentTerm} ({schoolProfile.session})
          </span>
        </div>

        <div>
          <span className="text-slate-500 font-semibold uppercase text-[10px] block">Gender:</span>
          <span className="font-medium text-slate-800">{student.gender}</span>
        </div>
        <div>
          <span className="text-slate-500 font-semibold uppercase text-[10px] block">Attendance:</span>
          <span className="font-bold text-slate-800">
            {attendancePresent} / {attendanceTotal} Days
          </span>
        </div>
        <div>
          <span className="text-slate-500 font-semibold uppercase text-[10px] block">Class Size:</span>
          <span className="font-bold text-slate-800">{totalStudentsInClass} Students</span>
        </div>
        <div>
          <span className="text-slate-500 font-semibold uppercase text-[10px] block">Position in Class:</span>
          <span className="font-black text-indigo-700 text-sm">
            {getOrdinalSuffix(positionInClass)} out of {totalStudentsInClass}
          </span>
        </div>
      </div>

      {/* 3. Academic Subjects & Scores Matrix (CA1, CA2, Midterm, Exam, Total) */}
      <div className="mb-4">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5 flex items-center justify-between">
          <span>Cognitive Academic Performance Record</span>
          <span className="text-[10px] font-normal text-slate-500">
            CA1: 10% | CA2: 10% | Midterm: 20% | Exam: 60% = Total: 100%
          </span>
        </h3>

        <div className="overflow-x-auto border border-slate-900 rounded-sm">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-200 text-slate-900 font-bold border-b border-slate-900 text-[11px] uppercase">
                <th className="py-2 px-2 border-r border-slate-400 w-8 text-center">S/N</th>
                <th className="py-2 px-2 border-r border-slate-400 min-w-[140px]">Subject Title</th>
                <th className="py-2 px-1 border-r border-slate-400 text-center w-14">
                  CA 1 <span className="block text-[9px] font-normal text-slate-600">(10)</span>
                </th>
                <th className="py-2 px-1 border-r border-slate-400 text-center w-14">
                  CA 2 <span className="block text-[9px] font-normal text-slate-600">(10)</span>
                </th>
                <th className="py-2 px-1 border-r border-slate-400 text-center w-16">
                  Midterm <span className="block text-[9px] font-normal text-slate-600">(20)</span>
                </th>
                <th className="py-2 px-1 border-r border-slate-400 text-center w-14">
                  Exam <span className="block text-[9px] font-normal text-slate-600">(60)</span>
                </th>
                <th className="py-2 px-1 border-r border-slate-400 text-center w-16 font-black bg-slate-300/60">
                  Total <span className="block text-[9px] font-normal text-slate-600">(100)</span>
                </th>
                <th className="py-2 px-1 border-r border-slate-400 text-center w-12">Grade</th>
                <th className="py-2 px-1 border-r border-slate-400 text-center w-14">Class Avg</th>
                <th className="py-2 px-1 border-r border-slate-400 text-center w-12">Pos</th>
                <th className="py-2 px-2 text-center w-24">Remark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-300 font-medium">
              {subjects.map((sub, index) => (
                <tr key={sub.subjectId} className="hover:bg-slate-50">
                  <td className="py-1.5 px-2 border-r border-slate-300 text-center text-slate-500 font-mono">
                    {index + 1}
                  </td>
                  <td className="py-1.5 px-2 border-r border-slate-300 font-semibold text-slate-900">
                    {sub.subjectName}
                  </td>
                  <td className="py-1.5 px-1 border-r border-slate-300 text-center font-mono">{sub.ca1}</td>
                  <td className="py-1.5 px-1 border-r border-slate-300 text-center font-mono">{sub.ca2}</td>
                  <td className="py-1.5 px-1 border-r border-slate-300 text-center font-mono">{sub.midterm}</td>
                  <td className="py-1.5 px-1 border-r border-slate-300 text-center font-mono">{sub.exam}</td>
                  <td className="py-1.5 px-1 border-r border-slate-300 text-center font-bold font-mono text-slate-900 bg-slate-100/70">
                    {sub.total}
                  </td>
                  <td className="py-1.5 px-1 border-r border-slate-300 text-center font-bold">
                    {sub.grade}
                  </td>
                  <td className="py-1.5 px-1 border-r border-slate-300 text-center font-mono text-slate-600">
                    {sub.subjectAverage}
                  </td>
                  <td className="py-1.5 px-1 border-r border-slate-300 text-center font-mono text-slate-700">
                    {getOrdinalSuffix(sub.subjectPosition)}
                  </td>
                  <td className="py-1.5 px-2 text-center text-[11px] text-slate-700">
                    {sub.remark}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Terminal Performance Metrics Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-indigo-50 border border-indigo-200 p-2.5 rounded-lg text-xs mb-4 text-center">
        <div className="border-r border-indigo-200/80">
          <span className="text-[10px] uppercase font-bold text-indigo-950 block">Total Marks:</span>
          <span className="font-extrabold text-sm text-indigo-900">
            {totalScore} / {maxPossibleScore}
          </span>
        </div>
        <div className="border-r border-indigo-200/80">
          <span className="text-[10px] uppercase font-bold text-indigo-950 block">Term Average:</span>
          <span className="font-black text-base text-indigo-700">{averageScore}%</span>
        </div>
        <div className="border-r border-indigo-200/80">
          <span className="text-[10px] uppercase font-bold text-indigo-950 block">Class Average:</span>
          <span className="font-extrabold text-sm text-slate-800">{classAverage}%</span>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-indigo-950 block">Overall Grade:</span>
          <span className="font-black text-sm text-indigo-900">
            {grade} ({overallRemark})
          </span>
        </div>
      </div>

      {/* 5. Affective & Psychomotor Domains (Behavioral Ratings) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-xs">
        {/* Affective Traits */}
        <div className="border border-slate-300 rounded p-2.5 bg-slate-50/50">
          <h4 className="font-bold text-[11px] uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1 mb-2">
            Affective & Behavioral Traits (Rating: 1 - 5)
          </h4>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-600">Punctuality:</span>
              <span className="font-bold font-mono">{'★'.repeat(behaviorTraits.punctuality)} ({behaviorTraits.punctuality}/5)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Neatness:</span>
              <span className="font-bold font-mono">{'★'.repeat(behaviorTraits.neatness)} ({behaviorTraits.neatness}/5)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Politeness:</span>
              <span className="font-bold font-mono">{'★'.repeat(behaviorTraits.politeness)} ({behaviorTraits.politeness}/5)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Honesty:</span>
              <span className="font-bold font-mono">{'★'.repeat(behaviorTraits.honesty)} ({behaviorTraits.honesty}/5)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Attentiveness:</span>
              <span className="font-bold font-mono">{'★'.repeat(behaviorTraits.attentiveness)} ({behaviorTraits.attentiveness}/5)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Teamwork:</span>
              <span className="font-bold font-mono">{'★'.repeat(behaviorTraits.teamwork)} ({behaviorTraits.teamwork}/5)</span>
            </div>
          </div>
        </div>

        {/* Psychomotor Skills */}
        <div className="border border-slate-300 rounded p-2.5 bg-slate-50/50">
          <h4 className="font-bold text-[11px] uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-1 mb-2">
            Psychomotor Skills & Practical Abilities (1 - 5)
          </h4>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-600">Handwriting:</span>
              <span className="font-bold font-mono">{'★'.repeat(psychomotorTraits.handwriting)} ({psychomotorTraits.handwriting}/5)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Sports & Games:</span>
              <span className="font-bold font-mono">{'★'.repeat(psychomotorTraits.sports)} ({psychomotorTraits.sports}/5)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Crafts / Practical:</span>
              <span className="font-bold font-mono">{'★'.repeat(psychomotorTraits.crafts)} ({psychomotorTraits.crafts}/5)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Public Speaking:</span>
              <span className="font-bold font-mono">{'★'.repeat(psychomotorTraits.publicSpeaking)} ({psychomotorTraits.publicSpeaking}/5)</span>
            </div>
            <div className="flex justify-between col-span-2">
              <span className="text-slate-600">Leadership Skills:</span>
              <span className="font-bold font-mono">{'★'.repeat(psychomotorTraits.leadership)} ({psychomotorTraits.leadership}/5)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Remarks and Signatures Section */}
      <div className="border border-slate-900 rounded p-3 text-xs space-y-3 mb-4">
        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-800 mb-0.5">
            <span className="uppercase">Class Teacher's Remark:</span>
          </div>
          <p className="text-slate-800 italic bg-slate-50 p-1.5 rounded border border-slate-200">
            "{teacherRemark}"
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-800 mb-0.5">
            <span className="uppercase">Principal's Evaluation & Recommendation:</span>
          </div>
          <p className="text-slate-800 italic bg-slate-50 p-1.5 rounded border border-slate-200">
            "{principalRemark}"
          </p>
        </div>

        <div className="pt-2 border-t border-slate-300 grid grid-cols-2 sm:grid-cols-3 gap-4 items-end text-center">
          <div>
            <div className="h-8 border-b border-dashed border-slate-400 flex items-center justify-center italic text-xs font-serif text-slate-600">
              {className} Teacher
            </div>
            <span className="text-[10px] font-semibold text-slate-500 uppercase block mt-0.5">
              Teacher's Signature & Date
            </span>
          </div>

          <div>
            <div className="h-8 border-b border-dashed border-slate-400 flex items-center justify-center font-serif italic text-xs font-bold text-slate-800">
              {schoolProfile.principalSignatureText || 'V. Adebayo'}
            </div>
            <span className="text-[10px] font-semibold text-slate-500 uppercase block mt-0.5">
              Principal's Stamp & Signature
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1 text-right sm:text-center">
            <span className="text-[10px] font-semibold text-slate-500 uppercase block">
              Next Term Resumption:
            </span>
            <span className="font-bold text-indigo-900 text-xs">
              {schoolProfile.nextTermBegins}
            </span>
          </div>
        </div>
      </div>

      {/* 7. Grading Key Legend Table at Footer */}
      <div className="border-t border-slate-300 pt-2 text-[9px] text-slate-600">
        <div className="font-bold uppercase tracking-wider text-slate-700 mb-1">
          Grading System Scale Key:
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-9 gap-1 text-center">
          {gradingScale.map((item) => (
            <div key={item.grade} className="border border-slate-200 p-0.5 rounded bg-slate-50">
              <span className="font-bold text-slate-900 block">{item.grade}</span>
              <span className="text-[8px] text-slate-500 block">
                {item.min}-{item.max}%
              </span>
              <span className="text-[8px] font-medium text-slate-700 block">{item.remark}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
