import React from 'react';
import { Plus } from 'lucide-react';
import { GRDLogo } from './GRDLogo';

export const Header = ({
  onOpenAddModal,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Logo */}
        <div className="flex items-center space-x-3">
          <GRDLogo />
          <div>
            <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
              <span>GRD</span>
              <span className="text-slate-400 font-normal">|</span>
              <span className="font-semibold text-slate-800">Academic & Scholarship Intelligence</span>
            </h1>
            <p className="text-[10px] text-slate-500 font-medium">
              GRD Analytics & Student Success Engine
            </p>
          </div>
        </div>

        {/* Controls & Navigation Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Add Student Record Button */}
          <button
            id="add-student-modal-btn"
            onClick={onOpenAddModal}
            className="inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">New Student</span>
          </button>
        </div>
      </div>
    </header>
  );
};
