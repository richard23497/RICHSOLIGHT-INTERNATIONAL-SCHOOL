import {
  ClassLevel,
  Subject,
  Student,
  AssessmentScore,
  GradeScaleItem,
  SchoolProfile,
  StudentReportCard,
  StudentSubjectReport,
} from '../types';

export const DEFAULT_GRADING_SCALE: GradeScaleItem[] = [
  { min: 75, max: 100, grade: 'A1', remark: 'Excellent', gpa: 4.0, badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  { min: 70, max: 74, grade: 'B2', remark: 'Very Good', gpa: 3.5, badgeColor: 'bg-teal-100 text-teal-800 border-teal-300' },
  { min: 65, max: 69, grade: 'B3', remark: 'Good', gpa: 3.0, badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-300' },
  { min: 60, max: 64, grade: 'C4', remark: 'Credit', gpa: 2.5, badgeColor: 'bg-blue-100 text-blue-800 border-blue-300' },
  { min: 55, max: 59, grade: 'C5', remark: 'Credit', gpa: 2.0, badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
  { min: 50, max: 54, grade: 'C6', remark: 'Credit', gpa: 1.5, badgeColor: 'bg-amber-100 text-amber-800 border-amber-300' },
  { min: 45, max: 49, grade: 'D7', remark: 'Pass', gpa: 1.0, badgeColor: 'bg-orange-100 text-orange-800 border-orange-300' },
  { min: 40, max: 44, grade: 'E8', remark: 'Weak Pass', gpa: 0.5, badgeColor: 'bg-rose-100 text-rose-800 border-rose-300' },
  { min: 0, max: 39, grade: 'F9', remark: 'Fail', gpa: 0.0, badgeColor: 'bg-red-100 text-red-800 border-red-300' },
];

export const DEFAULT_SCHOOL_PROFILE: SchoolProfile = {
  name: 'KINGSWAY INTERNATIONAL COLLEGE',
  motto: 'Excellence, Integrity & Leadership',
  address: '14 Academic Avenue, Knowledge City, PMB 2040',
  phone: '+234 803 123 4567 / +234 812 987 6543',
  email: 'exams@kingswaycollege.edu.ng',
  website: 'www.kingswaycollege.edu.ng',
  logoText: 'KIC',
  currentTerm: 'First Term',
  session: '2025/2026',
  nextTermBegins: '12th January, 2026',
  schoolDaysTotal: 65,
  principalName: 'Dr. (Mrs.) Victoria Adebayo, Ph.D, FCE',
  principalSignatureText: 'V. Adebayo',
};

export const INITIAL_CLASSES: ClassLevel[] = [
  { id: 'cls-ss1', name: 'Senior Secondary 1 (SS 1)', code: 'SS 1', classTeacher: 'Mr. Emmanuel Okafor', capacity: 35 },
  { id: 'cls-ss2', name: 'Senior Secondary 2 (SS 2)', code: 'SS 2', classTeacher: 'Mrs. Fatima Bello', capacity: 30 },
  { id: 'cls-jss3', name: 'Junior Secondary 3 (JSS 3)', code: 'JSS 3', classTeacher: 'Mr. David Mensah', capacity: 40 },
];

export const INITIAL_SUBJECTS: Subject[] = [
  { id: 'sub-eng', code: 'ENG 101', name: 'English Language', category: 'Core', description: 'Grammar, Comprehension, Essay & Oral' },
  { id: 'sub-mth', code: 'MTH 101', name: 'Mathematics', category: 'Core', description: 'Algebra, Geometry, Trigonometry & Statistics' },
  { id: 'sub-phy', code: 'PHY 101', name: 'Physics', category: 'Science', description: 'Mechanics, Optics, Waves & Electricity' },
  { id: 'sub-chm', code: 'CHM 101', name: 'Chemistry', category: 'Science', description: 'Inorganic, Organic & Physical Chemistry' },
  { id: 'sub-bio', code: 'BIO 101', name: 'Biology', category: 'Science', description: 'Ecology, Genetics & Human Anatomy' },
  { id: 'sub-eco', code: 'ECO 101', name: 'Economics', category: 'Commercial', description: 'Micro & Macro Economics, Markets' },
  { id: 'sub-civ', code: 'CIV 101', name: 'Civic Education', category: 'Core', description: 'Citizenship, Governance & Values' },
  { id: 'sub-dat', code: 'DAT 101', name: 'Data Processing / ICT', category: 'Vocational', description: 'Computer Applications & Programming Basics' },
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-101',
    admissionNo: 'KIC/2025/001',
    fullName: 'David Chukwuma Obi',
    gender: 'Male',
    classId: 'cls-ss1',
    dateOfBirth: '2010-04-15',
    guardianName: 'Chief & Mrs. Obi',
    guardianPhone: '+234 802 334 5566',
    address: 'Plot 7, Victoria Island Crescent',
    daysPresent: 63,
    daysAbsent: 2,
  },
  {
    id: 'std-102',
    admissionNo: 'KIC/2025/002',
    fullName: 'Amina Zainab Yusuf',
    gender: 'Female',
    classId: 'cls-ss1',
    dateOfBirth: '2010-08-22',
    guardianName: 'Alhaji Yusuf Ibrahim',
    guardianPhone: '+234 809 112 3344',
    address: '19 Crescent Way, Lekki Phase 1',
    daysPresent: 65,
    daysAbsent: 0,
  },
  {
    id: 'std-103',
    admissionNo: 'KIC/2025/003',
    fullName: 'Oluwaseun Blessing Adeleke',
    gender: 'Female',
    classId: 'cls-ss1',
    dateOfBirth: '2010-01-10',
    guardianName: 'Engr. Taiwo Adeleke',
    guardianPhone: '+234 814 556 7788',
    address: '5 Banana Island View',
    daysPresent: 61,
    daysAbsent: 4,
  },
  {
    id: 'std-104',
    admissionNo: 'KIC/2025/004',
    fullName: 'Chinedu Victor Nnamdi',
    gender: 'Male',
    classId: 'cls-ss1',
    dateOfBirth: '2009-11-30',
    guardianName: 'Dr. Nnamdi Eze',
    guardianPhone: '+234 803 778 9900',
    address: '12 Maryland Estate',
    daysPresent: 64,
    daysAbsent: 1,
  },
  {
    id: 'std-105',
    admissionNo: 'KIC/2025/005',
    fullName: 'Khadijat Maryam Bello',
    gender: 'Female',
    classId: 'cls-ss1',
    dateOfBirth: '2010-06-18',
    guardianName: 'Hajia Bello',
    guardianPhone: '+234 816 443 2211',
    address: '8 Ikeja GRA Street',
    daysPresent: 62,
    daysAbsent: 3,
  },
  {
    id: 'std-106',
    admissionNo: 'KIC/2025/006',
    fullName: 'Tunde Harrison Balogun',
    gender: 'Male',
    classId: 'cls-ss2',
    dateOfBirth: '2009-03-12',
    guardianName: 'Barrister Balogun',
    guardianPhone: '+234 805 667 8899',
    address: '22 Surulere Gardens',
    daysPresent: 64,
    daysAbsent: 1,
  },
  {
    id: 'std-107',
    admissionNo: 'KIC/2025/007',
    fullName: 'Ngozi Somtochukwu Eze',
    gender: 'Female',
    classId: 'cls-ss2',
    dateOfBirth: '2009-09-05',
    guardianName: 'Prof. Eze',
    guardianPhone: '+234 811 223 3445',
    address: '3 Yaba Tech Road',
    daysPresent: 65,
    daysAbsent: 0,
  },
];

// Helper to generate initial scores for students
const generateSampleScores = (): AssessmentScore[] => {
  const scores: AssessmentScore[] = [];

  const rawScoreData: Record<string, Record<string, { ca1: number; ca2: number; midterm: number; exam: number }>> = {
    'std-101': {
      'sub-eng': { ca1: 9, ca2: 8, midterm: 18, exam: 52 }, // 87 -> A1
      'sub-mth': { ca1: 10, ca2: 10, midterm: 19, exam: 56 }, // 95 -> A1
      'sub-phy': { ca1: 8, ca2: 9, midterm: 17, exam: 48 }, // 82 -> A1
      'sub-chm': { ca1: 9, ca2: 8, midterm: 16, exam: 45 }, // 78 -> A1
      'sub-bio': { ca1: 9, ca2: 9, midterm: 18, exam: 50 }, // 86 -> A1
      'sub-eco': { ca1: 8, ca2: 7, midterm: 15, exam: 44 }, // 74 -> B2
      'sub-civ': { ca1: 9, ca2: 9, midterm: 18, exam: 54 }, // 90 -> A1
      'sub-dat': { ca1: 10, ca2: 10, midterm: 20, exam: 58 }, // 98 -> A1
    },
    'std-102': {
      'sub-eng': { ca1: 10, ca2: 9, midterm: 19, exam: 55 }, // 93 -> A1
      'sub-mth': { ca1: 9, ca2: 8, midterm: 18, exam: 51 }, // 86 -> A1
      'sub-phy': { ca1: 9, ca2: 9, midterm: 18, exam: 53 }, // 89 -> A1
      'sub-chm': { ca1: 10, ca2: 9, midterm: 19, exam: 54 }, // 92 -> A1
      'sub-bio': { ca1: 10, ca2: 10, midterm: 20, exam: 57 }, // 97 -> A1
      'sub-eco': { ca1: 9, ca2: 9, midterm: 18, exam: 52 }, // 88 -> A1
      'sub-civ': { ca1: 9, ca2: 8, midterm: 17, exam: 50 }, // 84 -> A1
      'sub-dat': { ca1: 9, ca2: 9, midterm: 19, exam: 55 }, // 92 -> A1
    },
    'std-103': {
      'sub-eng': { ca1: 8, ca2: 7, midterm: 14, exam: 42 }, // 71 -> B2
      'sub-mth': { ca1: 7, ca2: 6, midterm: 12, exam: 38 }, // 63 -> C4
      'sub-phy': { ca1: 7, ca2: 8, midterm: 14, exam: 39 }, // 68 -> B3
      'sub-chm': { ca1: 8, ca2: 7, midterm: 13, exam: 40 }, // 68 -> B3
      'sub-bio': { ca1: 8, ca2: 8, midterm: 15, exam: 46 }, // 77 -> A1
      'sub-eco': { ca1: 7, ca2: 8, midterm: 15, exam: 44 }, // 74 -> B2
      'sub-civ': { ca1: 8, ca2: 8, midterm: 16, exam: 48 }, // 80 -> A1
      'sub-dat': { ca1: 8, ca2: 7, midterm: 15, exam: 45 }, // 75 -> A1
    },
    'std-104': {
      'sub-eng': { ca1: 7, ca2: 7, midterm: 13, exam: 37 }, // 64 -> C4
      'sub-mth': { ca1: 9, ca2: 8, midterm: 17, exam: 49 }, // 83 -> A1
      'sub-phy': { ca1: 8, ca2: 8, midterm: 16, exam: 46 }, // 78 -> A1
      'sub-chm': { ca1: 7, ca2: 8, midterm: 14, exam: 41 }, // 70 -> B2
      'sub-bio': { ca1: 7, ca2: 6, midterm: 12, exam: 36 }, // 61 -> C4
      'sub-eco': { ca1: 6, ca2: 7, midterm: 12, exam: 34 }, // 59 -> C5
      'sub-civ': { ca1: 8, ca2: 7, midterm: 15, exam: 42 }, // 72 -> B2
      'sub-dat': { ca1: 9, ca2: 9, midterm: 17, exam: 51 }, // 86 -> A1
    },
    'std-105': {
      'sub-eng': { ca1: 8, ca2: 8, midterm: 16, exam: 46 }, // 78 -> A1
      'sub-mth': { ca1: 6, ca2: 7, midterm: 11, exam: 32 }, // 56 -> C5
      'sub-phy': { ca1: 6, ca2: 6, midterm: 10, exam: 29 }, // 51 -> C6
      'sub-chm': { ca1: 7, ca2: 7, midterm: 12, exam: 35 }, // 61 -> C4
      'sub-bio': { ca1: 8, ca2: 7, midterm: 15, exam: 43 }, // 73 -> B2
      'sub-eco': { ca1: 8, ca2: 8, midterm: 16, exam: 47 }, // 79 -> A1
      'sub-civ': { ca1: 9, ca2: 8, midterm: 17, exam: 49 }, // 83 -> A1
      'sub-dat': { ca1: 7, ca2: 8, midterm: 14, exam: 42 }, // 71 -> B2
    },
    'std-106': {
      'sub-eng': { ca1: 9, ca2: 8, midterm: 17, exam: 50 },
      'sub-mth': { ca1: 8, ca2: 9, midterm: 18, exam: 52 },
      'sub-phy': { ca1: 9, ca2: 9, midterm: 19, exam: 54 },
      'sub-chm': { ca1: 8, ca2: 8, midterm: 16, exam: 48 },
      'sub-bio': { ca1: 8, ca2: 9, midterm: 17, exam: 49 },
      'sub-eco': { ca1: 9, ca2: 8, midterm: 18, exam: 51 },
      'sub-civ': { ca1: 9, ca2: 9, midterm: 18, exam: 53 },
      'sub-dat': { ca1: 10, ca2: 9, midterm: 19, exam: 57 },
    },
    'std-107': {
      'sub-eng': { ca1: 9, ca2: 10, midterm: 19, exam: 56 },
      'sub-mth': { ca1: 10, ca2: 9, midterm: 19, exam: 55 },
      'sub-phy': { ca1: 9, ca2: 10, midterm: 19, exam: 55 },
      'sub-chm': { ca1: 10, ca2: 10, midterm: 20, exam: 58 },
      'sub-bio': { ca1: 9, ca2: 9, midterm: 19, exam: 54 },
      'sub-eco': { ca1: 10, ca2: 9, midterm: 19, exam: 55 },
      'sub-civ': { ca1: 10, ca2: 10, midterm: 20, exam: 58 },
      'sub-dat': { ca1: 10, ca2: 10, midterm: 20, exam: 59 },
    },
  };

  INITIAL_STUDENTS.forEach((student) => {
    const studentScores = rawScoreData[student.id] || {};
    INITIAL_SUBJECTS.forEach((subject) => {
      const entry = studentScores[subject.id] || { ca1: 7, ca2: 7, midterm: 14, exam: 40 };
      scores.push({
        id: `sc-${student.id}-${subject.id}`,
        studentId: student.id,
        subjectId: subject.id,
        classId: student.classId,
        ca1: entry.ca1,
        ca2: entry.ca2,
        midterm: entry.midterm,
        exam: entry.exam,
      });
    });
  });

  return scores;
};

const STORAGE_KEYS = {
  CLASSES: 'school_classes_v1',
  SUBJECTS: 'school_subjects_v1',
  STUDENTS: 'school_students_v1',
  SCORES: 'school_scores_v1',
  PROFILE: 'school_profile_v1',
  GRADING_SCALE: 'school_grading_scale_v1',
};

// Storage retrieval helper with safe parsing
export const loadData = <T>(key: string, defaultValue: T): T => {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return defaultValue;
    return JSON.parse(stored) as T;
  } catch (err) {
    console.error(`Failed to load ${key} from storage:`, err);
    return defaultValue;
  }
};

export const saveData = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Failed to save ${key} to storage:`, err);
  }
};

export const getClasses = (): ClassLevel[] => loadData(STORAGE_KEYS.CLASSES, []);
export const saveClasses = (classes: ClassLevel[]) => saveData(STORAGE_KEYS.CLASSES, classes);

export const getSubjects = (): Subject[] => loadData(STORAGE_KEYS.SUBJECTS, []);
export const saveSubjects = (subjects: Subject[]) => saveData(STORAGE_KEYS.SUBJECTS, subjects);

export const getStudents = (): Student[] => loadData(STORAGE_KEYS.STUDENTS, []);
export const saveStudents = (students: Student[]) => saveData(STORAGE_KEYS.STUDENTS, students);

export const getScores = (): AssessmentScore[] => loadData(STORAGE_KEYS.SCORES, []);
export const saveScores = (scores: AssessmentScore[]) => saveData(STORAGE_KEYS.SCORES, scores);

export const getSchoolProfile = (): SchoolProfile => loadData(STORAGE_KEYS.PROFILE, DEFAULT_SCHOOL_PROFILE);
export const saveSchoolProfile = (profile: SchoolProfile) => saveData(STORAGE_KEYS.PROFILE, profile);

export const getGradingScale = (): GradeScaleItem[] => loadData(STORAGE_KEYS.GRADING_SCALE, DEFAULT_GRADING_SCALE);
export const saveGradingScale = (scale: GradeScaleItem[]) => saveData(STORAGE_KEYS.GRADING_SCALE, scale);

export const clearAllPortalData = () => {
  saveClasses([]);
  saveSubjects([]);
  saveStudents([]);
  saveScores([]);
};

export const resetAllDataToDefault = () => {
  saveClasses(INITIAL_CLASSES);
  saveSubjects(INITIAL_SUBJECTS);
  saveStudents(INITIAL_STUDENTS);
  saveScores(generateSampleScores());
  saveSchoolProfile(DEFAULT_SCHOOL_PROFILE);
  saveGradingScale(DEFAULT_GRADING_SCALE);
};

// Score & Grading Evaluation
export const calculateTotalScore = (score: { ca1?: number; ca2?: number; midterm?: number; exam?: number }): number => {
  const ca1 = Math.max(0, Math.min(10, Number(score.ca1) || 0));
  const ca2 = Math.max(0, Math.min(10, Number(score.ca2) || 0));
  const midterm = Math.max(0, Math.min(20, Number(score.midterm) || 0));
  const exam = Math.max(0, Math.min(60, Number(score.exam) || 0));
  return Math.round((ca1 + ca2 + midterm + exam) * 10) / 10;
};

export const evaluateGrade = (total: number, scale: GradeScaleItem[] = DEFAULT_GRADING_SCALE): GradeScaleItem => {
  const rounded = Math.round(total);
  const match = scale.find((item) => rounded >= item.min && rounded <= item.max);
  return (
    match || {
      min: 0,
      max: 39,
      grade: 'F9',
      remark: 'Fail',
      gpa: 0.0,
      badgeColor: 'bg-red-100 text-red-800 border-red-300',
    }
  );
};

// Ordinal Suffix helper (e.g. 1st, 2nd, 3rd, 4th)
export const getOrdinalSuffix = (num: number): string => {
  if (num <= 0) return '-';
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) return `${num}st`;
  if (j === 2 && k !== 12) return `${num}nd`;
  if (j === 3 && k !== 13) return `${num}rd`;
  return `${num}th`;
};

// Generate Teacher & Principal Remarks based on Average Score
export const generateTeacherRemark = (avg: number): string => {
  if (avg >= 85) return 'An outstanding and exemplary academic performance. Demonstrates exceptional mastery across all subjects. Keep maintaining this golden standard!';
  if (avg >= 75) return 'An excellent result with commendable dedication and consistency. Capable of even greater heights with continuous focus.';
  if (avg >= 65) return 'A very good term result. Shows solid understanding, though there is still room for improvement in weaker areas.';
  if (avg >= 55) return 'A satisfactory performance. Needs to devote more study time to core subjects to achieve higher grades.';
  if (avg >= 45) return 'A fair effort, but requires urgent focus, regular study habits, and remedial assistance.';
  return 'A weak performance that falls below expectation. Must sit up and work much harder next term.';
};

export const generatePrincipalRemark = (avg: number): string => {
  if (avg >= 85) return 'Distinguished result. Commended for scholastic excellence and exemplary conduct.';
  if (avg >= 75) return 'Remarkable achievement. Keep up the high intellectual spirit and leadership.';
  if (avg >= 65) return 'Good result. Has potential to be among the top echelon of the class.';
  if (avg >= 50) return 'Promising effort. Encouraged to step up academic discipline next term.';
  return 'Below standard. Parent consultation advised for targeted academic intervention.';
};

// Generate Full Student Report Card
export const generateStudentReportCard = (
  studentId: string,
  students: Student[],
  classes: ClassLevel[],
  subjects: Subject[],
  scores: AssessmentScore[],
  profile: SchoolProfile,
  gradingScale: GradeScaleItem[]
): StudentReportCard | null => {
  const student = students.find((s) => s.id === studentId);
  if (!student) return null;

  const currentClass = classes.find((c) => c.id === student.classId);
  const classStudents = students.filter((s) => s.classId === student.classId);
  const totalStudentsInClass = classStudents.length;

  // Compute all scores for students in this class for ranking purposes
  const studentTotalsMap = new Map<string, { total: number; count: number }>();
  classStudents.forEach((st) => {
    const stScores = scores.filter((sc) => sc.studentId === st.id);
    let sum = 0;
    stScores.forEach((sc) => {
      sum += calculateTotalScore(sc);
    });
    studentTotalsMap.set(st.id, { total: sum, count: stScores.length });
  });

  // Calculate overall class rankings based on average
  const sortedStudents = [...classStudents].sort((a, b) => {
    const aData = studentTotalsMap.get(a.id) || { total: 0, count: 1 };
    const bData = studentTotalsMap.get(b.id) || { total: 0, count: 1 };
    const aAvg = aData.count > 0 ? aData.total / aData.count : 0;
    const bAvg = bData.count > 0 ? bData.total / bData.count : 0;
    return bAvg - aAvg;
  });

  const positionInClass = Math.max(
    1,
    sortedStudents.findIndex((s) => s.id === student.id) + 1
  );

  // Calculate subject-level statistics across the class
  const studentSubjectReports: StudentSubjectReport[] = [];
  let totalScoreObtained = 0;

  subjects.forEach((subj) => {
    // All scores in this class for this subject
    const classSubjectScores = scores.filter(
      (sc) => sc.subjectId === subj.id && classStudents.some((st) => st.id === sc.studentId)
    );

    const calculatedSubjectScores = classSubjectScores.map((sc) => ({
      studentId: sc.studentId,
      total: calculateTotalScore(sc),
    }));

    const sortedSubjectTotals = [...calculatedSubjectScores].sort((a, b) => b.total - a.total);
    const highestScoreInSubject = sortedSubjectTotals.length > 0 ? sortedSubjectTotals[0].total : 0;
    const lowestScoreInSubject =
      sortedSubjectTotals.length > 0 ? sortedSubjectTotals[sortedSubjectTotals.length - 1].total : 0;
    const subjectAverage =
      sortedSubjectTotals.length > 0
        ? Math.round(
            (sortedSubjectTotals.reduce((acc, curr) => acc + curr.total, 0) / sortedSubjectTotals.length) * 10
          ) / 10
        : 0;

    const studentScore = scores.find((sc) => sc.studentId === student.id && sc.subjectId === subj.id);
    const ca1 = studentScore ? Math.max(0, Math.min(10, studentScore.ca1 || 0)) : 0;
    const ca2 = studentScore ? Math.max(0, Math.min(10, studentScore.ca2 || 0)) : 0;
    const midterm = studentScore ? Math.max(0, Math.min(20, studentScore.midterm || 0)) : 0;
    const exam = studentScore ? Math.max(0, Math.min(60, studentScore.exam || 0)) : 0;
    const total = calculateTotalScore({ ca1, ca2, midterm, exam });
    totalScoreObtained += total;

    const gradeInfo = evaluateGrade(total, gradingScale);
    const subjectPosIndex = sortedSubjectTotals.findIndex((item) => item.studentId === student.id);
    const subjectPosition = subjectPosIndex >= 0 ? subjectPosIndex + 1 : 1;

    studentSubjectReports.push({
      subjectId: subj.id,
      subjectCode: subj.code,
      subjectName: subj.name,
      category: subj.category,
      ca1,
      ca2,
      midterm,
      exam,
      total,
      grade: gradeInfo.grade,
      remark: gradeInfo.remark,
      badgeColor: gradeInfo.badgeColor,
      subjectAverage,
      subjectPosition,
      highestScoreInSubject,
      lowestScoreInSubject,
    });
  });

  const subjectCount = subjects.length || 1;
  const maxPossibleScore = subjectCount * 100;
  const averageScore = Math.round((totalScoreObtained / subjectCount) * 10) / 10;
  const overallGrade = evaluateGrade(averageScore, gradingScale);

  // Calculate Class Average
  let classTotalSum = 0;
  studentTotalsMap.forEach((val) => {
    classTotalSum += val.count > 0 ? val.total / val.count : 0;
  });
  const classAverage =
    totalStudentsInClass > 0 ? Math.round((classTotalSum / totalStudentsInClass) * 10) / 10 : averageScore;

  // Determine traits dynamically based on student standing / seed
  const attendancePresent = student.daysPresent ?? profile.schoolDaysTotal - (student.daysAbsent ?? 0);
  const attendanceTotal = profile.schoolDaysTotal;

  const getTraitScore = (base: number, variance: number) => {
    const val = Math.round(base + (averageScore > 70 ? 1 : 0) - variance);
    return Math.max(3, Math.min(5, val));
  };

  return {
    student,
    className: currentClass?.name || 'Class',
    schoolProfile: profile,
    subjects: studentSubjectReports,
    totalScore: totalScoreObtained,
    maxPossibleScore,
    averageScore,
    grade: overallGrade.grade,
    overallRemark: overallGrade.remark,
    positionInClass,
    totalStudentsInClass,
    classAverage,
    attendancePresent,
    attendanceTotal,
    behaviorTraits: {
      punctuality: getTraitScore(4, 0),
      neatness: getTraitScore(5, 0),
      politeness: getTraitScore(5, 0),
      honesty: getTraitScore(5, 0),
      attentiveness: getTraitScore(4, averageScore < 50 ? 1 : 0),
      teamwork: getTraitScore(4, 0),
    },
    psychomotorTraits: {
      handwriting: getTraitScore(4, 0),
      sports: getTraitScore(4, 0),
      crafts: getTraitScore(4, 0),
      publicSpeaking: getTraitScore(4, averageScore < 60 ? 1 : 0),
      leadership: getTraitScore(4, positionInClass > 3 ? 1 : 0),
    },
    teacherRemark: generateTeacherRemark(averageScore),
    principalRemark: generatePrincipalRemark(averageScore),
  };
};
