'use client';

import React, { useState, useMemo } from 'react';
import { Search, MapPin, GraduationCap, ExternalLink } from 'lucide-react';
import { clsx } from 'clsx';

// South African Colleges for students with APS < 18
const COLLEGE_PROGRAMS = [
  // TVET Colleges
  { id: 101, institution: 'Cape Peninsula University of Technology (CPUT)', program: 'National Certificate: Information Technology', apsRequired: 15, location: 'Cape Town', type: 'TVET College', duration: '1 year', website: 'https://www.cput.ac.za' },
  { id: 102, institution: 'Durban University of Technology (DUT)', program: 'National Certificate: Business Studies', apsRequired: 14, location: 'Durban', type: 'TVET College', duration: '1 year', website: 'https://www.dut.ac.za' },
  { id: 103, institution: 'Central Johannesburg TVET College', program: 'National Certificate: Hospitality', apsRequired: 12, location: 'Johannesburg', type: 'TVET College', duration: '1 year', website: 'https://www.cjc.edu.za' },
  { id: 104, institution: 'West Coast TVET College', program: 'National Certificate: Automotive', apsRequired: 13, location: 'Vredenburg', type: 'TVET College', duration: '1 year', website: 'https://www.westcoastcollege.co.za' },
  { id: 105, institution: 'Ekurhuleni East TVET College', program: 'National Certificate: Electrical Infrastructure Construction', apsRequired: 15, location: 'Benoni', type: 'TVET College', duration: '1 year', website: 'https://www.eec.edu.za' },
  { id: 106, institution: 'False Bay TVET College', program: 'National Certificate: Tourism', apsRequired: 14, location: 'Cape Town', type: 'TVET College', duration: '1 year', website: 'https://www.falsebaycollege.co.za' },
  { id: 107, institution: 'Gert Sibande TVET College', program: 'National Certificate: Agriculture', apsRequired: 12, location: 'Ermelo', type: 'TVET College', duration: '1 year', website: 'https://www.gscollege.co.za' },
  { id: 108, institution: 'Goldfields TVET College', program: 'National Certificate: Mining', apsRequired: 16, location: 'Welkom', type: 'TVET College', duration: '1 year', website: 'https://www.goldfields.edu.za' },
  { id: 109, institution: 'Ikhala TVET College', program: 'National Certificate: Office Administration', apsRequired: 13, location: 'Alice', type: 'TVET College', duration: '1 year', website: 'https://www.ikhalacollege.co.za' },
  { id: 110, institution: 'King Hintsa TVET College', program: 'National Certificate: Early Childhood Development', apsRequired: 14, location: 'Centane', type: 'TVET College', duration: '1 year', website: 'https://www.kinghintsa.co.za' },
  
  // Private Colleges
  { id: 111, institution: 'Boston City Campus', program: 'Higher Certificate: Marketing', apsRequired: 16, location: 'Multiple Locations', type: 'Private College', duration: '1 year', website: 'https://www.boston.co.za' },
  { id: 112, institution: 'Damelin', program: 'Higher Certificate: Human Resources', apsRequired: 17, location: 'Multiple Locations', type: 'Private College', duration: '1 year', website: 'https://www.damelin.co.za' },
  { id: 113, institution: 'CTI Education Group', program: 'Higher Certificate: Graphic Design', apsRequired: 15, location: 'Multiple Locations', type: 'Private College', duration: '1 year', website: 'https://www.cti.ac.za' },
  { id: 114, institution: 'Rosebank College', program: 'Higher Certificate: Journalism', apsRequired: 16, location: 'Multiple Locations', type: 'Private College', duration: '1 year', website: 'https://www.rosebankcollege.co.za' },
  { id: 115, institution: 'Varsity College', program: 'Higher Certificate: Psychology', apsRequired: 17, location: 'Multiple Locations', type: 'Private College', duration: '1 year', website: 'https://www.varsitycollege.co.za' },
  
  // Community Colleges
  { id: 116, institution: 'Northlink College', program: 'National Certificate: Plumbing', apsRequired: 12, location: 'Cape Town', type: 'Community College', duration: '1 year', website: 'https://www.northlink.co.za' },
  { id: 117, institution: 'South Cape TVET College', program: 'National Certificate: Carpentry', apsRequired: 11, location: 'George', type: 'Community College', duration: '1 year', website: 'https://www.southcape.edu.za' },
  { id: 118, institution: 'Coastal KZN TVET College', program: 'National Certificate: Beauty Therapy', apsRequired: 13, location: 'Durban', type: 'Community College', duration: '1 year', website: 'https://www.coastalkzn.co.za' },
  { id: 119, institution: 'Waterberg TVET College', program: 'National Certificate: Welding', apsRequired: 12, location: 'Mokopane', type: 'Community College', duration: '1 year', website: 'https://www.waterbergcollege.co.za' },
  { id: 120, institution: 'Capricorn TVET College', program: 'National Certificate: Boilermaking', apsRequired: 14, location: 'Polokwane', type: 'Community College', duration: '1 year', website: 'https://www.capricorncollege.co.za' }
];

// South African Universities and their programs with APS requirements
const UNIVERSITY_PROGRAMS = [
  // University of Cape Town
  { id: 1, university: 'University of Cape Town', program: 'Medicine (MBChB)', apsRequired: 42, location: 'Cape Town', faculty: 'Health Sciences', duration: '6 years', website: 'https://www.uct.ac.za/apply' },
  { id: 2, university: 'University of Cape Town', program: 'Law (LLB)', apsRequired: 38, location: 'Cape Town', faculty: 'Law', duration: '4 years', website: 'https://www.uct.ac.za/apply' },
  { id: 3, university: 'University of Cape Town', program: 'Engineering (Mechanical)', apsRequired: 35, location: 'Cape Town', faculty: 'Engineering', duration: '4 years', website: 'https://www.uct.ac.za/apply' },
  { id: 4, university: 'University of Cape Town', program: 'Computer Science', apsRequired: 34, location: 'Cape Town', faculty: 'Science', duration: '3 years', website: 'https://www.uct.ac.za/apply' },
  { id: 5, university: 'University of Cape Town', program: 'Business Science', apsRequired: 36, location: 'Cape Town', faculty: 'Commerce', duration: '3 years', website: 'https://www.uct.ac.za/apply' },

  // University of the Witwatersrand
  { id: 6, university: 'University of the Witwatersrand', program: 'Medicine (MBChB)', apsRequired: 42, location: 'Johannesburg', faculty: 'Health Sciences', duration: '6 years', website: 'https://www.wits.ac.za/applications' },
  { id: 7, university: 'University of the Witwatersrand', program: 'Mining Engineering', apsRequired: 33, location: 'Johannesburg', faculty: 'Engineering', duration: '4 years', website: 'https://www.wits.ac.za/applications' },
  { id: 8, university: 'University of the Witwatersrand', program: 'Actuarial Science', apsRequired: 38, location: 'Johannesburg', faculty: 'Science', duration: '3 years', website: 'https://www.wits.ac.za/applications' },
  { id: 9, university: 'University of the Witwatersrand', program: 'Psychology', apsRequired: 32, location: 'Johannesburg', faculty: 'Humanities', duration: '3 years', website: 'https://www.wits.ac.za/applications' },

  // Stellenbosch University
  { id: 10, university: 'Stellenbosch University', program: 'Medicine (MBChB)', apsRequired: 40, location: 'Stellenbosch', faculty: 'Medicine and Health Sciences', duration: '6 years', website: 'https://www.sun.ac.za/english/apply' },
  { id: 11, university: 'Stellenbosch University', program: 'Engineering (Civil)', apsRequired: 34, location: 'Stellenbosch', faculty: 'Engineering', duration: '4 years', website: 'https://www.sun.ac.za/english/apply' },
  { id: 12, university: 'Stellenbosch University', program: 'Accounting', apsRequired: 35, location: 'Stellenbosch', faculty: 'Economic and Management Sciences', duration: '3 years', website: 'https://www.sun.ac.za/english/apply' },

  // University of Pretoria
  { id: 13, university: 'University of Pretoria', program: 'Veterinary Science', apsRequired: 38, location: 'Pretoria', faculty: 'Veterinary Science', duration: '6 years', website: 'https://www.up.ac.za/apply' },
  { id: 14, university: 'University of Pretoria', program: 'Architecture', apsRequired: 32, location: 'Pretoria', faculty: 'Engineering, Built Environment and IT', duration: '5 years', website: 'https://www.up.ac.za/apply' },
  { id: 15, university: 'University of Pretoria', program: 'Information Technology', apsRequired: 30, location: 'Pretoria', faculty: 'Engineering, Built Environment and IT', duration: '3 years', website: 'https://www.up.ac.za/apply' },

  // University of KwaZulu-Natal
  { id: 16, university: 'University of KwaZulu-Natal', program: 'Medicine (MBChB)', apsRequired: 40, location: 'Durban', faculty: 'Health Sciences', duration: '6 years', website: 'https://www.ukzn.ac.za/apply' },
  { id: 17, university: 'University of KwaZulu-Natal', program: 'Engineering (Chemical)', apsRequired: 32, location: 'Durban', faculty: 'Engineering', duration: '4 years', website: 'https://www.ukzn.ac.za/apply' },
  { id: 18, university: 'University of KwaZulu-Natal', program: 'Education', apsRequired: 24, location: 'Durban', faculty: 'Education', duration: '4 years', website: 'https://www.ukzn.ac.za/apply' },

  // Rhodes University
  { id: 19, university: 'Rhodes University', program: 'Journalism', apsRequired: 30, location: 'Grahamstown', faculty: 'Humanities', duration: '3 years', website: 'https://www.ru.ac.za/apply' },
  { id: 20, university: 'Rhodes University', program: 'Pharmacy', apsRequired: 35, location: 'Grahamstown', faculty: 'Pharmacy', duration: '4 years', website: 'https://www.ru.ac.za/apply' },

  // University of the Western Cape
  { id: 21, university: 'University of the Western Cape', program: 'Dentistry', apsRequired: 38, location: 'Cape Town', faculty: 'Dentistry', duration: '5 years', website: 'https://www.uwc.ac.za/apply' },
  { id: 22, university: 'University of the Western Cape', program: 'Social Work', apsRequired: 26, location: 'Cape Town', faculty: 'Community and Health Sciences', duration: '4 years', website: 'https://www.uwc.ac.za/apply' },

  // North-West University
  { id: 23, university: 'North-West University', program: 'Teaching (Foundation Phase)', apsRequired: 22, location: 'Potchefstroom', faculty: 'Education', duration: '4 years', website: 'https://www.nwu.ac.za/apply' },
  { id: 24, university: 'North-West University', program: 'Business Management', apsRequired: 26, location: 'Potchefstroom', faculty: 'Economic and Management Sciences', duration: '3 years', website: 'https://www.nwu.ac.za/apply' },

  // University of the Free State
  { id: 25, university: 'University of the Free State', program: 'Agriculture', apsRequired: 24, location: 'Bloemfontein', faculty: 'Natural and Agricultural Sciences', duration: '4 years', website: 'https://www.ufs.ac.za/apply' },
  { id: 26, university: 'University of the Free State', program: 'Nursing', apsRequired: 28, location: 'Bloemfontein', faculty: 'Health Sciences', duration: '4 years', website: 'https://www.ufs.ac.za/apply' },
];

const FACULTIES = [...new Set(UNIVERSITY_PROGRAMS.map(p => p.faculty))];
const UNIVERSITIES = [...new Set(UNIVERSITY_PROGRAMS.map(p => p.university))];
const COLLEGE_TYPES = [...new Set(COLLEGE_PROGRAMS.map(p => p.type))];
const INSTITUTIONS = [...new Set(COLLEGE_PROGRAMS.map(p => p.institution))];

interface Program {
  id: number;
  university?: string;
  institution?: string;
  program: string;
  apsRequired: number;
  location: string;
  faculty?: string;
  type?: string;
  duration: string;
  website: string;
}

interface UniversityProgramsProps {
  apsScore: number;
  onProgramSelect?: (program: Program) => void;
}

export default function UniversityPrograms({ apsScore, onProgramSelect }: UniversityProgramsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState('');
  const [selectedCollegeType, setSelectedCollegeType] = useState('');
  const [selectedInstitution, setSelectedInstitution] = useState('');
  const [showOnlyEligible, setShowOnlyEligible] = useState(false);
  
  // Determine if we should show colleges or universities
  const showColleges = apsScore > 0 && apsScore < 18;
  const currentPrograms = showColleges ? COLLEGE_PROGRAMS : UNIVERSITY_PROGRAMS;

  const filteredPrograms = useMemo(() => {
    const filtered = currentPrograms.filter(program => {
      const institutionName = ('university' in program ? program.university : program.institution) || '';
      const matchesSearch = program.program.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           institutionName.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (showColleges) {
        const collegeProgram = program as typeof COLLEGE_PROGRAMS[0];
        const matchesType = !selectedCollegeType || collegeProgram.type === selectedCollegeType;
        const matchesInstitution = !selectedInstitution || collegeProgram.institution === selectedInstitution;
        const matchesEligibility = !showOnlyEligible || apsScore >= program.apsRequired;
        return matchesSearch && matchesType && matchesInstitution && matchesEligibility;
      } else {
        const universityProgram = program as typeof UNIVERSITY_PROGRAMS[0];
        const matchesFaculty = !selectedFaculty || universityProgram.faculty === selectedFaculty;
        const matchesUniversity = !selectedUniversity || universityProgram.university === selectedUniversity;
        const matchesEligibility = !showOnlyEligible || apsScore >= program.apsRequired;
        return matchesSearch && matchesFaculty && matchesUniversity && matchesEligibility;
      }
    });

    // Sort programs: eligible first, then close matches, then non-eligible
    return filtered.sort((a, b) => {
      if (apsScore === 0) return 0; // No sorting if no APS score
      
      const aEligible = apsScore >= a.apsRequired;
      const bEligible = apsScore >= b.apsRequired;
      const aClose = apsScore >= a.apsRequired - 3 && apsScore < a.apsRequired;
      const bClose = apsScore >= b.apsRequired - 3 && apsScore < b.apsRequired;
      
      // Eligible programs first
      if (aEligible && !bEligible) return -1;
      if (!aEligible && bEligible) return 1;
      
      // If both eligible or both not eligible, sort by APS requirement (lower first for eligible, higher first for non-eligible)
      if (aEligible && bEligible) {
        return a.apsRequired - b.apsRequired;
      }
      
      // Close matches before non-eligible
      if (aClose && !bClose && !bEligible) return -1;
      if (!aClose && bClose && !aEligible) return 1;
      
      // For non-eligible programs, sort by APS requirement (closer to user's score first)
      return Math.abs(a.apsRequired - apsScore) - Math.abs(b.apsRequired - apsScore);
    });
  }, [searchTerm, selectedFaculty, selectedUniversity, selectedCollegeType, selectedInstitution, showOnlyEligible, apsScore, showColleges, currentPrograms]);

  const getEligibilityStatus = (requiredAPS: number) => {
    if (apsScore === 0) return { status: 'Enter APS', color: 'text-gray-500', bg: 'bg-gray-50', border: 'border-gray-200' };
    if (apsScore >= requiredAPS) {
      return { status: 'Eligible', color: 'text-primary-600', bg: 'bg-primary-50', border: 'border-primary-200' };
    } else if (apsScore >= requiredAPS - 3) {
      return { status: 'Close', color: 'text-secondary-600', bg: 'bg-secondary-50', border: 'border-secondary-200' };
    } else {
      return { status: 'Not Eligible', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
    }
  };

  const handleViewDetails = (program: Program) => {
    window.open(program.website, '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3 mb-4">
          <GraduationCap className="h-8 w-8 text-dark-700" />
          <h2 className="text-2xl sm:text-3xl font-heading text-dark-700">
            {showColleges ? 'South African Colleges' : 'University Programs'}
          </h2>
          {apsScore > 0 && (
            <span className="px-3 py-1 bg-primary-100 text-dark-700 rounded-full text-sm font-body">
              Your APS: {apsScore}
            </span>
          )}
        </div>
        
        {showColleges && (
          <div className="mb-4 p-4 bg-secondary-50 border border-secondary-200 rounded-lg">
            <p className="text-sm text-dark-600 font-body">
              💡 <strong>Good news!</strong> With an APS score below 18, we&apos;re showing you South African colleges and TVET institutions that offer excellent career-focused programs. These institutions provide practical skills training and can be a great pathway to employment or further studies.
            </p>
          </div>
        )}
        
        {/* Search and Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search programs or universities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-light-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent text-dark-700 font-body"
            />
          </div>
          
          {showColleges ? (
            <>
              <select
                value={selectedCollegeType}
                onChange={(e) => setSelectedCollegeType(e.target.value)}
                className="w-full p-2 border border-light-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent text-dark-700 font-body"
              >
                <option value="">All College Types</option>
                {COLLEGE_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              
              <select
                value={selectedInstitution}
                onChange={(e) => setSelectedInstitution(e.target.value)}
                className="w-full p-2 border border-light-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent text-dark-700 font-body"
              >
                <option value="">All Institutions</option>
                {INSTITUTIONS.map(institution => (
                  <option key={institution} value={institution}>{institution}</option>
                ))}
              </select>
            </>
          ) : (
            <>
              <select
                value={selectedFaculty}
                onChange={(e) => setSelectedFaculty(e.target.value)}
                className="w-full p-2 border border-light-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent text-dark-700 font-body"
              >
                <option value="">All Faculties</option>
                {FACULTIES.map(faculty => (
                  <option key={faculty} value={faculty}>{faculty}</option>
                ))}
              </select>
              
              <select
                value={selectedUniversity}
                onChange={(e) => setSelectedUniversity(e.target.value)}
                className="w-full p-2 border border-light-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent text-dark-700 font-body"
              >
                <option value="">All Universities</option>
                {UNIVERSITIES.map(university => (
                  <option key={university} value={university}>{university}</option>
                ))}
              </select>
            </>
          )}
          
          <label className="flex items-center space-x-2 p-2">
            <input
              type="checkbox"
              checked={showOnlyEligible}
              onChange={(e) => setShowOnlyEligible(e.target.checked)}
              className="rounded border-light-300 text-primary-600 focus:ring-primary-500"
              disabled={apsScore === 0}
            />
            <span className="text-sm text-dark-700 font-body">Show only eligible programs</span>
          </label>
        </div>
      </div>

      {/* Results */}
      <div className="grid gap-4">
        {filteredPrograms.length === 0 ? (
          <div className="text-center py-12">
            <GraduationCap className="h-12 w-12 text-light-400 mx-auto mb-4" />
              <h3 className="text-lg font-heading text-dark-700 mb-2">No programs found</h3>
              <p className="text-dark-600 font-body">Try adjusting your search criteria or filters.</p>
          </div>
        ) : (
          filteredPrograms.map(program => {
            const eligibility = getEligibilityStatus(program.apsRequired);
            return (
              <div
                key={program.id}
                className={clsx(
                  "p-6 rounded-lg border-2 transition-all hover:shadow-md cursor-pointer",
                  eligibility.bg,
                  eligibility.border
                )}
                onClick={() => onProgramSelect?.(program)}
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 space-y-2 sm:space-y-0">
                  <div>
                    <h3 className="text-lg sm:text-xl font-heading text-dark-700 mb-1">{program.program}</h3>
                    <p className="text-dark-600 font-body">
                      {'university' in program ? program.university : program.institution}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className={clsx("px-3 py-1 rounded-full text-sm font-medium inline-block", eligibility.color, eligibility.bg)}>
                      {eligibility.status}
                    </div>
                    <p className="text-sm text-dark-600 font-body mt-1">APS Required: {program.apsRequired}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-dark-600 font-body">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{program.location}</span>
                  </div>
                  <div>
                    <span className="font-medium">
                      {showColleges ? 'Type:' : 'Faculty:'}
                    </span>{' '}
                    {showColleges 
                      ? (program as typeof COLLEGE_PROGRAMS[0]).type 
                      : (program as typeof UNIVERSITY_PROGRAMS[0]).faculty
                    }
                  </div>
                  <div>
                    <span className="font-medium">Duration:</span> {program.duration}
                  </div>
                  <div 
                    className="flex items-center space-x-1 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewDetails(program);
                    }}
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span className="text-dark-700 hover:text-dark-700/80">View Details</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
      
      {filteredPrograms.length > 0 && (
        <div className="mt-6 text-center text-sm text-dark-600 font-body">
          Showing {filteredPrograms.length} of {currentPrograms.length} {showColleges ? 'college programs' : 'university programs'}
        </div>
      )}
    </div>
  );
}
