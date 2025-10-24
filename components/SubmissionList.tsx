
import React from 'react';
import { StudentSubmission } from '../types';
import SubmissionCard from './SubmissionCard';

interface SubmissionListProps {
  submissions: StudentSubmission[];
}

const SubmissionList: React.FC<SubmissionListProps> = ({ submissions }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-700 pb-2 border-b border-slate-200">Saved Submissions</h2>
      {submissions.length === 0 ? (
        <div className="text-center py-16 px-6 bg-white rounded-xl shadow-lg">
           <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
             <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
           </svg>
          <h3 className="mt-2 text-sm font-medium text-slate-900">No submissions yet</h3>
          <p className="mt-1 text-sm text-slate-500">Fill out the form to add the first one.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {submissions.map((submission) => (
            <SubmissionCard key={submission.id} submission={submission} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SubmissionList;
