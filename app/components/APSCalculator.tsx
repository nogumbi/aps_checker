'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Calculator, BookOpen, Trophy } from 'lucide-react';
import { clsx } from 'clsx';

// South African NSC (National Senior Certificate) school subjects
const SA_SUBJECTS = [
  { code: 'ENG', name: 'English Home Language', required: true },
  { code: 'ENGFAL', name: 'English First Additional Language' },
  { code: 'AFR', name: 'Afrikaans Home Language' },
  { code: 'AFRFAL', name: 'Afrikaans First Additional Language' },
  { code: 'ZULU', name: 'isiZulu Home Language' },
  { code: 'XHOSA', name: 'isiXhosa Home Language' },
  { code: 'SOTHO', name: 'Sesotho Home Language' },
  { code: 'TSWANA', name: 'Setswana Home Language' },
  { code: 'MATH', name: 'Mathematics', popular: true },
  { code: 'MATHLIT', name: 'Mathematical Literacy', popular: true },
  { code: 'PHYS', name: 'Physical Sciences', popular: true },
  { code: 'LIFESCI', name: 'Life Sciences', popular: true },
  { code: 'ACCT', name: 'Accounting', popular: true },
  { code: 'ECON', name: 'Economics', popular: true },
  { code: 'BUSSTU', name: 'Business Studies', popular: true },
  { code: 'GEOG', name: 'Geography' },
  { code: 'HIST', name: 'History' },
  { code: 'LIFEORIEN', name: 'Life Orientation', required: true },
  { code: 'TOURISM', name: 'Tourism' },
  { code: 'CONSCI', name: 'Consumer Studies' },
  { code: 'HOSPIT', name: 'Hospitality Studies' },
  { code: 'COMPAPP', name: 'Computer Applications Technology' },
  { code: 'INFTECH', name: 'Information Technology' },
  { code: 'ENGTECH', name: 'Engineering Graphics and Design' },
  { code: 'CIVTECH', name: 'Civil Technology' },
  { code: 'ELECTECH', name: 'Electrical Technology' },
  { code: 'MECHTECH', name: 'Mechanical Technology' },
  { code: 'AGRISCI', name: 'Agricultural Sciences' },
  { code: 'AGRITECH', name: 'Agricultural Technology' },
  { code: 'DRAMAT', name: 'Dramatic Arts' },
  { code: 'DANCE', name: 'Dance Studies' },
  { code: 'MUSIC', name: 'Music' },
  { code: 'VISART', name: 'Visual Arts' },
  { code: 'DESIGN', name: 'Design' },
  { code: 'RELIGION', name: 'Religion Studies' },
];

// Grade to points conversion (NSC system)
const GRADE_POINTS = {
  'A': 7, 'B': 6, 'C': 5, 'D': 4, 'E': 3, 'F': 2, 'G': 1
};

const GRADES = Object.keys(GRADE_POINTS);

interface SubjectGrade {
  subject: string;
  grade: string;
  id: string;
}

interface APSCalculatorProps {
  onAPSCalculated: (aps: number) => void;
}

export default function APSCalculator({ onAPSCalculated }: APSCalculatorProps) {
  const [subjects, setSubjects] = useState<SubjectGrade[]>([
    { subject: 'ENG', grade: '', id: '1' },
    { subject: '', grade: '', id: '2' },
    { subject: '', grade: '', id: '3' },
    { subject: '', grade: '', id: '4' },
    { subject: '', grade: '', id: '5' },
    { subject: '', grade: '', id: '6' },
  ]);
  const [lifeOrientation, setLifeOrientation] = useState<SubjectGrade>({ subject: 'LIFEORIEN', grade: '', id: '7' });
  const [apsScore, setApsScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const calculateAPS = useCallback(() => {
    let totalPoints = 0;
    let validSubjects = 0;
    
    subjects.forEach(({ subject, grade }) => {
      if (subject && grade && GRADE_POINTS[grade as keyof typeof GRADE_POINTS]) {
        totalPoints += GRADE_POINTS[grade as keyof typeof GRADE_POINTS];
        validSubjects++;
      }
    });
    
    // Add Life Orientation with half points
    if (lifeOrientation.grade && GRADE_POINTS[lifeOrientation.grade as keyof typeof GRADE_POINTS]) {
      totalPoints += GRADE_POINTS[lifeOrientation.grade as keyof typeof GRADE_POINTS] / 2;
      validSubjects++;
    }
    
    const aps = validSubjects >= 7 ? totalPoints : 0;
    setApsScore(aps);
    setShowResult(validSubjects >= 7);
    onAPSCalculated(aps);
  }, [subjects, lifeOrientation, onAPSCalculated]);

  const updateSubject = (id: string, field: 'subject' | 'grade', value: string) => {
    const newSubjects = subjects.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    );
    setSubjects(newSubjects);
  };

  const updateLifeOrientation = (field: 'subject' | 'grade', value: string) => {
    setLifeOrientation(prev => ({ ...prev, [field]: value }));
  };

  // Functions for adding/removing subjects are disabled to maintain fixed 6 subjects

  const getAvailableSubjects = (currentId: string) => {
    const usedSubjects = subjects
      .filter(s => s.id !== currentId)
      .map(s => s.subject)
      .filter(Boolean);
    return SA_SUBJECTS.filter(subject => !usedSubjects.includes(subject.code));
  };

  const getValidSubjectCount = () => {
    const mainSubjects = subjects.filter(({ subject, grade }) => subject && grade).length;
    const lifeOrientationValid = lifeOrientation.grade ? 1 : 0;
    return mainSubjects + lifeOrientationValid;
  };

  const getAPSCategory = (aps: number) => {
    if (aps >= 40) return { category: 'Excellent', color: 'text-dark-700', bg: 'bg-primary-50', border: 'border-primary-300' };
    if (aps >= 35) return { category: 'Very Good', color: 'text-primary-700', bg: 'bg-secondary-50', border: 'border-secondary-300' };
    if (aps >= 30) return { category: 'Good', color: 'text-dark-700', bg: 'bg-light-50', border: 'border-light-300' };
    if (aps >= 25) return { category: 'Average', color: 'text-secondary-700', bg: 'bg-dark-50', border: 'border-dark-300' };
    return { category: 'Below Average', color: 'text-dark-700', bg: 'bg-red-50', border: 'border-red-300' };
  };

  useEffect(() => {
    calculateAPS();
  }, [subjects, lifeOrientation, calculateAPS]);

  const validSubjectCount = getValidSubjectCount();
  const apsCategory = getAPSCategory(apsScore);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-dark-700 to-primary-600 px-4 sm:px-8 py-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Calculator className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-white">APS Calculator</h2>
              <p className="text-white/80 text-sm font-body">Calculate your Admission Points Score for SA Universities</p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-8">
          {/* Instructions */}
          <div className="bg-light-50 border border-primary-300 rounded-xl p-4 mb-6 sm:mb-8">
            <div className="flex items-start space-x-3">
              <BookOpen className="h-5 w-5 text-primary-600 mt-0.5" />
              <div>
                <h3 className="font-heading font-semibold text-dark-700 mb-1">How it works</h3>
                <p className="text-dark-600 font-body text-sm">
                  Complete all 6 subjects plus Life Orientation (subject 7) to calculate your APS. English Home Language is required for university admission.
                </p>
              </div>
            </div>
          </div>

          {/* Subjects */}
          <div className="space-y-4 mb-6 sm:mb-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-heading font-semibold text-dark-700">Your 6 Main Subjects</h3>
              <span className="text-sm font-body text-dark-700 bg-primary-100 px-3 py-1 rounded-full">
                6 subjects required
              </span>
            </div>

            <div className="grid gap-4 sm:gap-6">
            {subjects.map((subjectGrade, index) => {
              const availableSubjects = getAvailableSubjects(subjectGrade.id);
              const isRequired = subjectGrade.id === '1';
              return (
                <div key={subjectGrade.id} className="bg-light-50 rounded-xl p-4 sm:p-6 border border-primary-300">
                  <div className="flex items-center mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </span>
                      <span className="font-body font-medium text-dark-700 text-sm sm:text-base">
                        {isRequired ? 'English Home Language (Required)' : `Subject ${index + 1}`}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-body font-medium text-dark-700 mb-2">
                        Subject
                      </label>
                      <select
                        value={subjectGrade.subject}
                        onChange={(e) => updateSubject(subjectGrade.id, 'subject', e.target.value)}
                        className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-dark-700 font-body"
                        disabled={isRequired}
                      >
                        <option value="">Select a subject</option>
                        {availableSubjects.map(subject => (
                          <option key={subject.code} value={subject.code}>
                            {subject.name} {subject.popular && '⭐'}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-body font-medium text-dark-700 mb-2">
                        Grade
                      </label>
                      <select
                        value={subjectGrade.grade}
                        onChange={(e) => updateSubject(subjectGrade.id, 'grade', e.target.value)}
                        className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-dark-700 font-body"
                        disabled={!subjectGrade.subject}
                      >
                        <option value="">Select grade</option>
                        {GRADES.map(grade => (
                          <option key={grade} value={grade}>
                            {grade} ({GRADE_POINTS[grade as keyof typeof GRADE_POINTS]} points)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
               );
             })}             </div>
          </div>

          {/* Life Orientation (Subject 7) */}
          <div className="space-y-4 mb-6 sm:mb-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-heading font-semibold text-dark-700">Life Orientation (Subject 7)</h3>
              <span className="text-sm font-body text-dark-700 bg-primary-100 px-3 py-1 rounded-full">
                Half points (÷2)
              </span>
            </div>

            <div className="bg-light-50 rounded-xl p-4 sm:p-6 border border-primary-300">
              <div className="flex items-center mb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    7
                  </span>
                  <span className="font-body font-medium text-dark-700 text-sm sm:text-base">
                    Life Orientation (Required - Half Points)
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-body font-medium text-dark-700 mb-2">
                    Subject
                  </label>
                  <select
                    value={lifeOrientation.subject}
                    onChange={(e) => updateLifeOrientation('subject', e.target.value)}
                    className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-dark-700 font-body"
                    disabled
                  >
                    <option value="LIFEORIEN">Life Orientation</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-body font-medium text-dark-700 mb-2">
                    Grade
                  </label>
                  <select
                    value={lifeOrientation.grade}
                    onChange={(e) => updateLifeOrientation('grade', e.target.value)}
                    className="w-full p-3 border border-primary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white text-dark-700 font-body"
                  >
                    <option value="">Select grade</option>
                    {GRADES.map(grade => (
                      <option key={grade} value={grade}>
                        {grade} ({(GRADE_POINTS[grade as keyof typeof GRADE_POINTS] / 2).toFixed(1)} points)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="bg-gradient-to-r from-light-50 to-secondary-50 rounded-xl p-4 sm:p-6 border border-primary-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 space-y-3 sm:space-y-0">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-600 rounded-lg">
                  <Trophy className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-dark-700">Your APS Score</h3>
                  <p className="text-sm font-body text-dark-600">Subjects completed: {validSubjectCount}/7</p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-2xl sm:text-3xl font-heading font-bold text-dark-700">{apsScore}</div>
                <div className="text-sm font-body text-dark-600">APS Points</div>
              </div>
            </div>
            
            {validSubjectCount < 7 && (
              <div className="bg-orange-50 border border-orange-300 rounded-lg p-4">
                <p className="text-dark-800 font-body text-sm">
                  <strong>Note:</strong> Complete all 6 main subjects plus Life Orientation (including English Home Language) to calculate your APS and view university programs.
                </p>
              </div>
            )}
            
            {showResult && (
              <div className={clsx(
                "p-4 rounded-lg border-2",
                apsCategory.bg,
                apsCategory.border
              )}>
                <div className="flex items-center space-x-2 mb-2">
                  <Trophy className={clsx("h-5 w-5", apsCategory.color)} />
                  <span className={clsx("font-heading font-semibold", apsCategory.color)}>
                    {apsCategory.category} APS Score
                  </span>
                </div>
                <p className="text-sm font-body text-dark-700">
                  Your APS of {apsScore.toFixed(1)} qualifies you for various university programs. The University Programs tab will now show your eligible options!
                </p>
              </div>
            )}
          </div>

          {/* Grade Scale Reference */}
          <div className="mt-6 sm:mt-8 bg-light-50 rounded-xl p-4 sm:p-6 border border-primary-300">
            <h3 className="font-heading font-semibold text-dark-700 mb-4">Grade Scale Reference</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3">
              {Object.entries(GRADE_POINTS).map(([grade, points]) => (
                <div key={grade} className="text-center p-2 sm:p-3 bg-white rounded-lg border border-primary-300 shadow-sm">
                  <div className="font-heading font-bold text-base sm:text-lg text-dark-700">{grade}</div>
                  <div className="text-xs sm:text-sm font-body text-dark-600">{points} pts</div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm font-body text-dark-600">
                <strong>Note:</strong> Life Orientation points are divided by 2 (e.g., A = 3.5 pts, B = 3.0 pts)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
