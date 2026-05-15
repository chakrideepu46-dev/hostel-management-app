import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Building2, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function BranchSelection() {
  const [selectedBranch, setSelectedBranch] = useState(null);
  const navigate = useNavigate();

  const branches = [
    { id: 1, name: 'Downtown Main', address: '124 Financial District, NY', capacity: '450 beds' },
    { id: 2, name: 'North Campus', address: '88 University Ave, NY', capacity: '320 beds' },
    { id: 3, name: 'West End Heights', address: '45 Riverside Dr, NY', capacity: '200 beds' },
  ];

  const handleContinue = () => {
    if (selectedBranch) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-indigo-100 text-indigo-600 rounded-full mb-6 shadow-sm">
            <Building2 size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight">Select your Branch</h1>
          <p className="text-slate-500 mt-4 text-lg md:text-xl font-light">Choose the property you want to manage today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {branches.map((branch) => (
            <button
              key={branch.id}
              onClick={() => setSelectedBranch(branch.id)}
              className={`relative flex flex-col text-left p-8 rounded-3xl border-2 transition-all duration-300 ease-out ${
                selectedBranch === branch.id 
                  ? 'border-indigo-600 bg-white shadow-[0_20px_40px_-12px_rgba(79,70,229,0.25)] scale-[1.03] transform' 
                  : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-lg hover:-translate-y-1'
              }`}
            >
              {selectedBranch === branch.id && (
                <div className="absolute top-6 right-6 text-indigo-600 transition-all">
                  <CheckCircle2 size={28} className="fill-indigo-100" />
                </div>
              )}
              <div className={`p-4 rounded-2xl inline-block mb-6 transition-colors duration-300 ${selectedBranch === branch.id ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-100 text-slate-500'}`}>
                <MapPin size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">{branch.name}</h3>
              <p className="text-base font-medium text-slate-500 mb-6">{branch.address}</p>
              <div className="mt-auto inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                {branch.capacity}
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleContinue}
            disabled={!selectedBranch}
            className={`group flex items-center gap-3 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ${
              selectedBranch 
                ? 'bg-[#0F172A] hover:bg-indigo-600 text-white shadow-xl shadow-slate-900/20 hover:shadow-indigo-600/30 hover:-translate-y-1' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-70'
            }`}
          >
            Continue to Dashboard
            <ArrowRight size={22} className={`transition-transform ${selectedBranch ? 'group-hover:translate-x-1' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
