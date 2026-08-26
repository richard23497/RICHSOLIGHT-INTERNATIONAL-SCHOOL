import React, { useState } from 'react';
import {
  BookOpen,
  School,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  Users,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { ClassLevel, Subject, Student } from '../types';

interface ClassSubjectManagerProps {
  classes: ClassLevel[];
  subjects: Subject[];
  students: Student[];
  onSaveClasses: (classes: ClassLevel[]) => void;
  onSaveSubjects: (subjects: Subject[]) => void;
  onNavigateToScores: (classId: string, subjectId: string) => void;
}

export const ClassSubjectManager: React.FC<ClassSubjectManagerProps> = ({
  classes,
  subjects,
  students,
  onSaveClasses,
  onSaveSubjects,
  onNavigateToScores,
}) => {
  const [activeTab, setActiveTab] = useState<'classes' | 'subjects'>('classes');

  // Class Form State
  const [editingClassId, setEditingClassId] = useState<string | null>(null);
  const [classNameInput, setClassNameInput] = useState('');
  const [classCodeInput, setClassCodeInput] = useState('');
  const [classTeacherInput, setClassTeacherInput] = useState('');
  const [classCapacityInput, setClassCapacityInput] = useState('35');

  // Subject Form State
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);
  const [subjectNameInput, setSubjectNameInput] = useState('');
  const [subjectCodeInput, setSubjectCodeInput] = useState('');
  const [subjectCategoryInput, setSubjectCategoryInput] = useState<Subject['category']>('Core');
  const [subjectDescInput, setSubjectDescInput] = useState('');

  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Class CRUD Handlers
  const handleSaveClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!classNameInput.trim() || !classCodeInput.trim()) return;

    if (editingClassId) {
      const updated = classes.map((c) =>
        c.id === editingClassId
          ? {
              ...c,
              name: classNameInput.trim(),
              code: classCodeInput.trim(),
              classTeacher: classTeacherInput.trim(),
              capacity: parseInt(classCapacityInput) || 35,
            }
          : c
      );
      onSaveClasses(updated);
      showNotification('Class updated successfully!');
    } else {
      const newClass: ClassLevel = {
        id: `cls-${Date.now()}`,
        name: classNameInput.trim(),
        code: classCodeInput.trim(),
        classTeacher: classTeacherInput.trim(),
        capacity: parseInt(classCapacityInput) || 35,
      };
      onSaveClasses([...classes, newClass]);
      showNotification('New class added successfully!');
    }

    resetClassForm();
  };

  const handleEditClass = (cls: ClassLevel) => {
    setEditingClassId(cls.id);
    setClassNameInput(cls.name);
    setClassCodeInput(cls.code);
    setClassTeacherInput(cls.classTeacher || '');
    setClassCapacityInput((cls.capacity || 35).toString());
  };

  const handleDeleteClass = (id: string) => {
    const studentCount = students.filter((s) => s.classId === id).length;
    if (studentCount > 0) {
      if (
        !window.confirm(
          `This class has ${studentCount} enrolled student(s). Deleting it will remove the class from the portal. Proceed?`
        )
      ) {
        return;
      }
    }
    onSaveClasses(classes.filter((c) => c.id !== id));
    showNotification('Class removed.');
    if (editingClassId === id) resetClassForm();
  };

  const resetClassForm = () => {
    setEditingClassId(null);
    setClassNameInput('');
    setClassCodeInput('');
    setClassTeacherInput('');
    setClassCapacityInput('35');
  };

  // Subject CRUD Handlers
  const handleSaveSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectNameInput.trim() || !subjectCodeInput.trim()) return;

    if (editingSubjectId) {
      const updated = subjects.map((s) =>
        s.id === editingSubjectId
          ? {
              ...s,
              name: subjectNameInput.trim(),
              code: subjectCodeInput.trim(),
              category: subjectCategoryInput,
              description: subjectDescInput.trim(),
            }
          : s
      );
      onSaveSubjects(updated);
      showNotification('Subject updated successfully!');
    } else {
      const newSubject: Subject = {
        id: `sub-${Date.now()}`,
        name: subjectNameInput.trim(),
        code: subjectCodeInput.trim(),
        category: subjectCategoryInput,
        description: subjectDescInput.trim(),
      };
      onSaveSubjects([...subjects, newSubject]);
      showNotification('New subject added to curriculum!');
    }

    resetSubjectForm();
  };

  const handleEditSubject = (subj: Subject) => {
    setEditingSubjectId(subj.id);
    setSubjectNameInput(subj.name);
    setSubjectCodeInput(subj.code);
    setSubjectCategoryInput(subj.category);
    setSubjectDescInput(subj.description || '');
  };

  const handleDeleteSubject = (id: string) => {
    if (
      !window.confirm(
        'Are you sure you want to delete this subject? Its grades will no longer appear on new report sheets.'
      )
    ) {
      return;
    }
    onSaveSubjects(subjects.filter((s) => s.id !== id));
    showNotification('Subject removed.');
    if (editingSubjectId === id) resetSubjectForm();
  };

  const resetSubjectForm = () => {
    setEditingSubjectId(null);
    setSubjectNameInput('');
    setSubjectCodeInput('');
    setSubjectCategoryInput('Core');
    setSubjectDescInput('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <School className="w-5 h-5 text-indigo-600" />
            Classes & Academic Curriculum
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Add and manage class arms, assign form teachers, and configure examination subjects.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('classes')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'classes'
                ? 'bg-white text-indigo-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <School className="w-3.5 h-3.5" />
            <span>Classes ({classes.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('subjects')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'subjects'
                ? 'bg-white text-indigo-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Subjects ({subjects.length})</span>
          </button>
        </div>
      </div>

      {notification && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2.5 rounded-lg flex items-center gap-2 text-xs font-medium">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {/* Tab 1: Classes Manager */}
      {activeTab === 'classes' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add / Edit Class Form */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              {editingClassId ? <Edit2 className="w-4 h-4 text-indigo-600" /> : <Plus className="w-4 h-4 text-indigo-600" />}
              {editingClassId ? 'Edit Class Details' : 'Add New Class'}
            </h3>

            <form onSubmit={handleSaveClass} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Class Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Secondary 1 (SS 1)"
                  value={classNameInput}
                  onChange={(e) => setClassNameInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Short Code *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SS 1"
                    value={classCodeInput}
                    onChange={(e) => setClassCodeInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Capacity
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={classCapacityInput}
                    onChange={(e) => setClassCapacityInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Class Teacher's Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mr. Emmanuel Okafor"
                  value={classTeacherInput}
                  onChange={(e) => setClassTeacherInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition-colors shadow-xs"
                >
                  {editingClassId ? 'Save Class' : 'Add Class'}
                </button>
                {editingClassId && (
                  <button
                    type="button"
                    onClick={resetClassForm}
                    className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors border border-slate-200"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Classes List */}
          <div className="lg:col-span-2 space-y-3">
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Configured Classes ({classes.length})
                </h3>
              </div>

              <div className="divide-y divide-slate-100">
                {classes.map((cls) => {
                  const studentCount = students.filter((s) => s.classId === cls.id).length;
                  return (
                    <div
                      key={cls.id}
                      className="p-4 hover:bg-slate-50/80 transition-colors flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 text-sm">{cls.name}</h4>
                          <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                            {cls.code}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          Teacher: <span className="font-medium text-slate-700">{cls.classTeacher || 'None'}</span> • Enrolled:{' '}
                          <span className="font-semibold text-slate-800">{studentCount}</span> of {cls.capacity || 35} students
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => {
                            const firstSubj = subjects[0]?.id || '';
                            onNavigateToScores(cls.id, firstSubj);
                          }}
                          className="px-2.5 py-1 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded transition-colors"
                        >
                          Gradebook
                        </button>
                        <button
                          onClick={() => handleEditClass(cls)}
                          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteClass(cls.id)}
                          className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Subjects Manager */}
      {activeTab === 'subjects' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add / Edit Subject Form */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              {editingSubjectId ? <Edit2 className="w-4 h-4 text-indigo-600" /> : <Plus className="w-4 h-4 text-indigo-600" />}
              {editingSubjectId ? 'Edit Subject' : 'Add Subject to Curriculum'}
            </h3>

            <form onSubmit={handleSaveSubject} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Subject Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mathematics"
                  value={subjectNameInput}
                  onChange={(e) => setSubjectNameInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Subject Code *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. MTH 101"
                    value={subjectCodeInput}
                    onChange={(e) => setSubjectCodeInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Category
                  </label>
                  <select
                    value={subjectCategoryInput}
                    onChange={(e) => setSubjectCategoryInput(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="Core">Core</option>
                    <option value="Science">Science</option>
                    <option value="Arts">Arts</option>
                    <option value="Commercial">Commercial</option>
                    <option value="General">General</option>
                    <option value="Vocational">Vocational</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Curriculum Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. Algebra, Geometry, Trigonometry"
                  value={subjectDescInput}
                  onChange={(e) => setSubjectDescInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition-colors shadow-xs"
                >
                  {editingSubjectId ? 'Save Subject' : 'Add Subject'}
                </button>
                {editingSubjectId && (
                  <button
                    type="button"
                    onClick={resetSubjectForm}
                    className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors border border-slate-200"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Subjects Table */}
          <div className="lg:col-span-2 space-y-3">
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Academic Subjects ({subjects.length})
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-100/80 border-b border-slate-200 font-bold text-slate-700 uppercase">
                      <th className="py-3 px-3">Subject</th>
                      <th className="py-3 px-3">Code</th>
                      <th className="py-3 px-3">Category</th>
                      <th className="py-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {subjects.map((subj) => (
                      <tr key={subj.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-3">
                          <div className="font-bold text-slate-900 text-sm">{subj.name}</div>
                          {subj.description && (
                            <div className="text-slate-400 text-[11px]">{subj.description}</div>
                          )}
                        </td>
                        <td className="py-3 px-3 font-mono font-semibold text-slate-700">
                          {subj.code}
                        </td>
                        <td className="py-3 px-3">
                          <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                            {subj.category}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => handleEditSubject(subj)}
                              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors"
                              title="Edit"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteSubject(subj.id)}
                              className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
