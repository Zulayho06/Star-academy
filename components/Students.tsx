import React, { useState } from 'react';
import { TRANSLATIONS, MOCK_STUDENTS } from '../constants';
import { Language, Student } from '../types';
import { Plus, Search, MoreVertical } from 'lucide-react';

interface StudentsProps {
  lang: Language;
}

const Students: React.FC<StudentsProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [students] = useState<Student[]>(MOCK_STUDENTS);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-800">{t.studentsList}</h2>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-indigo-200">
          <Plus className="w-4 h-4" />
          {t.addStudent}
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search students..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-sm">
                <th className="p-4 font-semibold">{t.name}</th>
                <th className="p-4 font-semibold">{t.courses}</th>
                <th className="p-4 font-semibold">{t.status}</th>
                <th className="p-4 font-semibold">{t.payment}</th>
                <th className="p-4 font-semibold text-right">{t.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="font-medium text-slate-900">{student.name}</div>
                    <div className="text-xs text-slate-400">ID: #{student.id.toString().padStart(4, '0')}</div>
                  </td>
                  <td className="p-4 text-slate-600">{student.course}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      student.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                      student.status === 'Inactive' ? 'bg-slate-100 text-slate-600' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {student.status === 'Active' ? t.active : student.status === 'Inactive' ? t.inactive : t.pending}
                    </span>
                  </td>
                  <td className="p-4">
                     <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      student.paymentStatus === 'Paid' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {student.paymentStatus === 'Paid' ? t.paid : t.unpaid}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-2 hover:bg-slate-200 rounded-full text-slate-500 transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Students;
