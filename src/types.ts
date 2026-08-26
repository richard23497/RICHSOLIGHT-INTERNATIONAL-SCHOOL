export interface ClassLevel {
  id: string;
  name: string;
  code: string;
  classTeacher?: string;
  capacity?: number;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  category: 'Core' | 'Science' | 'Arts' | 'Commercial' | 'General' | 'Vocational';
  description?: string;
}

export interface Student {
  id: string;
  admissionNo: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  classId: string;
  dateOfBirth?: string;
  guardianName?: string;
  guardianPhone?: string;
  address?: string;
  avatar?: string;
  daysPresent?: number;
  daysAbsent?: number;
}

export interface AssessmentScore {
  id: string;
  studentId: string;
  subjectId: string;
  classId: string;
  ca1: number; // Max 10
  ca2: number; // Max 10
  midterm: number; // Max 20
  exam: number; // Max 60
  teacherComment?: string;
}

export interface GradeScaleItem {
  min: number;
  max: number;
  grade: string;
  remark: string;
  gpa: number;
  badgeColor: string;
}

export interface SchoolProfile {
  name: string;
  motto: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  logoText: string;
  currentTerm: 'First Term' | 'Second Term' | 'Third Term';
  session: string; // e.g. "2025/2026"
  nextTermBegins: string;
  schoolDaysTotal: number;
  principalName: string;
  principalSignatureText: string;
}

export interface StudentSubjectReport {
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  category: string;
  ca1: number;
  ca2: number;
  midterm: number;
  exam: number;
  total: number;
  grade: string;
  remark: string;
  badgeColor: string;
  subjectAverage: number;
  subjectPosition: number;
  highestScoreInSubject: number;
  lowestScoreInSubject: number;
}

export interface StudentReportCard {
  student: Student;
  className: string;
  schoolProfile: SchoolProfile;
  subjects: StudentSubjectReport[];
  totalScore: number;
  maxPossibleScore: number;
  averageScore: number;
  grade: string;
  overallRemark: string;
  positionInClass: number;
  totalStudentsInClass: number;
  classAverage: number;
  attendancePresent: number;
  attendanceTotal: number;
  behaviorTraits: {
    punctuality: number;
    neatness: number;
    politeness: number;
    honesty: number;
    attentiveness: number;
    teamwork: number;
  };
  psychomotorTraits: {
    handwriting: number;
    sports: number;
    crafts: number;
    publicSpeaking: number;
    leadership: number;
  };
  teacherRemark: string;
  principalRemark: string;
}
