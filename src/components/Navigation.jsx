import React from 'react';
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Award,
  FileText,
  Users,
  ShieldCheck,
} from 'lucide-react';

export const Navigation = ({
  activeTab,
  onTabChange,
  scholarshipCount,
  studentCount,
}) => {
  const navItems = [
    {
      id: 'overview',
      label: 'Executive Overview',
      icon: <BarChart3 className="w-4 h-4 mr-2" />,
    },
    {
      id: 'students',
      label: 'All Students List',
      icon: <Users className="w-4 h-4 mr-2" />,
      badge: studentCount ? `${studentCount} Active` : undefined,
      badgeColor: 'bg-emerald-100 text-emerald-800',
    },
    {
      id: 'eligibility',
      label: 'Eligibility & Profile Form',
      icon: <ShieldCheck className="w-4 h-4 mr-2" />,
      badge: 'Evaluation',
      badgeColor: 'bg-emerald-100 text-emerald-800',
    },
    {
      id: 'academics',
      label: 'Academics & Projects',
      icon: <BookOpen className="w-4 h-4 mr-2" />,
    },
    {
      id: 'scheduling',
      label: 'Scheduling & Exams',
      icon: <CalendarDays className="w-4 h-4 mr-2" />,
    },
    {
      id: 'scholarship',
      label: 'Scholarship Engine',
      icon: <Award className="w-4 h-4 mr-2" />,
      badge: scholarshipCount > 0 ? `${scholarshipCount} Awardees` : undefined,
      badgeColor: 'bg-amber-100 text-amber-800',
    },
    {
      id: 'ai-report',
      label: 'Automated Reports',
      icon: <FileText className="w-4 h-4 mr-2" />,
      badge: 'Executive',
      badgeColor: 'bg-sky-100 text-sky-800',
    },
  ];

  return (
    <nav className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 overflow-x-auto py-2 no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                onClick={() => onTabChange(item.id)}
                className={`flex items-center px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${item.badgeColor}`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
