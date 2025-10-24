
import React, { useState } from 'react';
import { StudentSubmission } from './types';
import StudentForm from './components/StudentForm';
import SubmissionList from './components/SubmissionList';

function App() {
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([]);

  const question = "What is your favorite subject in school and why does it inspire you?";

  const handleSaveSubmission = (submissionData: Omit<StudentSubmission, 'id'>) => {
    const newSubmission: StudentSubmission = {
      ...submissionData,
      id: new Date().getTime().toString(), // Simple unique ID
    };
    setSubmissions(prevSubmissions => [newSubmission, ...prevSubmissions]);
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
            Student Information Form
          </h1>
        </div>
      </header>
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <StudentForm onSave={handleSaveSubmission} question={question} />
          </div>
          <div className="lg:col-span-3">
            <SubmissionList submissions={submissions} />
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-slate-500 text-sm">
        <p>Built with React, TypeScript, and Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;
