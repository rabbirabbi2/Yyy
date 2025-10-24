
import React, { useState } from 'react';
import { StudentSubmission } from '../types';
import InputField from './InputField';

interface StudentFormProps {
  onSave: (submissionData: Omit<StudentSubmission, 'id'>) => void;
  question: string;
}

const StudentForm: React.FC<StudentFormProps> = ({ onSave, question }) => {
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [studentId, setStudentId] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phoneNumber || !address || !studentId || !answer) {
      setError('All fields are required.');
      return;
    }
    setError('');
    onSave({ name, phoneNumber, address, studentId, question, answer });
    // Reset form
    setName('');
    setPhoneNumber('');
    setAddress('');
    setStudentId('');
    setAnswer('');
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg sticky top-24">
      <h2 className="text-xl font-semibold mb-6 text-slate-700">Enter Student Details</h2>
      {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded" role="alert">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-6">
        <InputField
          id="name"
          label="Full Name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Jane Doe"
        />
        <InputField
          id="phone"
          label="Phone Number"
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="e.g., (123) 456-7890"
        />
        <InputField
          id="address"
          label="Address"
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="e.g., 123 Main St, Anytown, USA"
        />
        <InputField
          id="studentId"
          label="Student ID"
          type="text"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="e.g., S123456"
        />
        <div>
          <label htmlFor="answer" className="block text-sm font-medium text-slate-700 mb-2">{question}</label>
          <textarea
            id="answer"
            rows={5}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
            placeholder="Your thoughtful answer..."
          />
        </div>
        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
        >
          Save Submission
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
