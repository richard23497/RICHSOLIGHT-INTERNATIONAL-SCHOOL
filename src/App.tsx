/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ClassLevel,
  Subject,
  Student,
  AssessmentScore,
  SchoolProfile,
  GradeScaleItem,
} from './types';
import {
  getClasses,
  saveClasses,
  getSubjects,
  saveSubjects,
  getStudents,
  saveStudents,
  getScores,
  saveScores,
  getSchoolProfile,
  saveSchoolProfile,
  getGradingScale,
  saveGradingScale,
  clearAllPortalData,
  resetAllDataToDefault,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ScoreEntry } from './components/ScoreEntry';
import { ReportCardView } from './components/ReportCardView';
import { StudentManager } from './components/StudentManager';
import { ClassSubjectManager } from './components/ClassSubjectManager';
import { SchoolSettings } from './components/SchoolSettings';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'scores' | 'reports' | 'students' | 'classes-subjects' | 'settings'
  >('dashboard');

  // Application Data States
  const [classes, setClasses] = useState<ClassLevel[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [scores, setScores] = useState<AssessmentScore[]>([]);
  const [schoolProfile, setSchoolProfile] = useState<SchoolProfile>(getSchoolProfile());
  const [gradingScale, setGradingScale] = useState<GradeScaleItem[]>(getGradingScale());

  // Deep linking state helpers
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<string>('');
  const [scoreTargetClassId, setScoreTargetClassId] = useState<string>('');
  const [scoreTargetSubjectId, setScoreTargetSubjectId] = useState<string>('');

  // Initial load - load stored or cleared data
  useEffect(() => {
    // Clear initial state to satisfy user clear all request
    clearAllPortalData();
    setClasses([]);
    setSubjects([]);
    setStudents([]);
    setScores([]);
    setSchoolProfile(getSchoolProfile());
    setGradingScale(getGradingScale());
  }, []);

  // Update handlers
  const handleSaveClasses = (updatedClasses: ClassLevel[]) => {
    setClasses(updatedClasses);
    saveClasses(updatedClasses);
  };

  const handleSaveSubjects = (updatedSubjects: Subject[]) => {
    setSubjects(updatedSubjects);
    saveSubjects(updatedSubjects);
  };

  const handleSaveStudents = (updatedStudents: Student[]) => {
    setStudents(updatedStudents);
    saveStudents(updatedStudents);
  };

  const handleSaveScores = (updatedScores: AssessmentScore[]) => {
    setScores(updatedScores);
    saveScores(updatedScores);
  };

  const handleSaveSchoolProfile = (updatedProfile: SchoolProfile) => {
    setSchoolProfile(updatedProfile);
    saveSchoolProfile(updatedProfile);
  };

  const handleSaveGradingScale = (updatedScale: GradeScaleItem[]) => {
    setGradingScale(updatedScale);
    saveGradingScale(updatedScale);
  };

  const handleClearAllData = () => {
    clearAllPortalData();
    setClasses([]);
    setSubjects([]);
    setStudents([]);
    setScores([]);
  };

  const handleResetAllData = () => {
    resetAllDataToDefault();
    setClasses(getClasses());
    setSubjects(getSubjects());
    setStudents(getStudents());
    setScores(getScores());
    setSchoolProfile(getSchoolProfile());
    setGradingScale(getGradingScale());
  };

  const getAllDataAsJson = (): string => {
    const data = {
      classes,
      subjects,
      students,
      scores,
      schoolProfile,
      gradingScale,
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  };

  const handleImportAllData = (jsonData: string) => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed.classes) handleSaveClasses(parsed.classes);
      if (parsed.subjects) handleSaveSubjects(parsed.subjects);
      if (parsed.students) handleSaveStudents(parsed.students);
      if (parsed.scores) handleSaveScores(parsed.scores);
      if (parsed.schoolProfile) handleSaveSchoolProfile(parsed.schoolProfile);
      if (parsed.gradingScale) handleSaveGradingScale(parsed.gradingScale);
    } catch (err) {
      console.error('Failed to import data:', err);
      alert('Could not parse imported JSON file.');
    }
  };

  // Navigations with contextual pre-selection
  const handleSelectStudentForReport = (studentId: string) => {
    setSelectedStudentForReport(studentId);
    setActiveTab('reports');
  };

  const handleSelectClassSubjectForScore = (classId: string, subjectId: string) => {
    setScoreTargetClassId(classId);
    setScoreTargetSubjectId(subjectId);
    setActiveTab('scores');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        schoolProfile={schoolProfile}
        onQuickPrint={() => setActiveTab('reports')}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && (
          <Dashboard
            classes={classes}
            subjects={subjects}
            students={students}
            scores={scores}
            schoolProfile={schoolProfile}
            gradingScale={gradingScale}
            onNavigate={setActiveTab}
            onSelectStudentForReport={handleSelectStudentForReport}
            onSelectClassSubjectForScore={handleSelectClassSubjectForScore}
          />
        )}

        {activeTab === 'scores' && (
          <ScoreEntry
            classes={classes}
            subjects={subjects}
            students={students}
            scores={scores}
            gradingScale={gradingScale}
            onSaveScores={handleSaveScores}
            onNavigateToReport={handleSelectStudentForReport}
            initialClassId={scoreTargetClassId}
            initialSubjectId={scoreTargetSubjectId}
          />
        )}

        {activeTab === 'reports' && (
          <ReportCardView
            students={students}
            classes={classes}
            subjects={subjects}
            scores={scores}
            schoolProfile={schoolProfile}
            gradingScale={gradingScale}
            selectedStudentId={selectedStudentForReport}
            onSelectStudent={setSelectedStudentForReport}
            onNavigateToScores={() => setActiveTab('scores')}
          />
        )}

        {activeTab === 'students' && (
          <StudentManager
            students={students}
            classes={classes}
            subjects={subjects}
            scores={scores}
            onSaveStudents={handleSaveStudents}
            onNavigateToScores={(classId, studentId) => {
              setScoreTargetClassId(classId);
              setActiveTab('scores');
            }}
            onNavigateToReport={handleSelectStudentForReport}
          />
        )}

        {activeTab === 'classes-subjects' && (
          <ClassSubjectManager
            classes={classes}
            subjects={subjects}
            students={students}
            onSaveClasses={handleSaveClasses}
            onSaveSubjects={handleSaveSubjects}
            onNavigateToScores={handleSelectClassSubjectForScore}
          />
        )}

        {activeTab === 'settings' && (
          <SchoolSettings
            schoolProfile={schoolProfile}
            gradingScale={gradingScale}
            onSaveSchoolProfile={handleSaveSchoolProfile}
            onSaveGradingScale={handleSaveGradingScale}
            onClearAllData={handleClearAllData}
            onResetAllData={handleResetAllData}
            onImportAllData={handleImportAllData}
            getAllDataAsJson={getAllDataAsJson}
          />
        )}
      </main>

      {/* Footer (hidden on print) */}
      <footer className="no-print bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            <span className="font-semibold text-slate-700">{schoolProfile.name}</span> • Exam
            Reporting & Terminal Assessment Portal
          </div>
          <div>
            CA1 (10) + CA2 (10) + Midterm (20) + Exam (60) = 100 Marks Scheme
          </div>
        </div>
      </footer>
    </div>
  );
}
