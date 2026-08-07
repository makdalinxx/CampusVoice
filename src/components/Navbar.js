import React from 'react';
import { Logo } from './Logo.js';
import { Plus, LayoutDashboard, HelpCircle, UserCheck, GraduationCap, LogOut, FileText, User } from 'lucide-react';

const h = React.createElement;

export const Navbar = ({
  currentUser,
  currentRole,
  activeTab,
  onTabChange,
  onOpenNewComplaintModal,
  onLogout,
}) => {
  return h(
    'header',
    { className: 'bg-white border-b border-slate-200/80 sticky top-0 z-40 backdrop-blur-md bg-white/95' },
    h(
      'div',
      { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4' },
      /* Brand Logo */
      h(Logo, { size: 'sm' }),

      /* Center Navigation Tabs (When logged in) */
      currentUser &&
        h(
          'nav',
          { className: 'hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/60' },
          currentRole === 'student'
            ? [
                h(
                  'button',
                  {
                    key: 'complaints',
                    onClick: () => onTabChange('complaints'),
                    className: `flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeTab === 'complaints'
                        ? 'bg-white text-indigo-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`,
                  },
                  h(FileText, { className: 'w-3.5 h-3.5 text-indigo-600' }),
                  'My Complaints'
                ),
                h(
                  'button',
                  {
                    key: 'faqs',
                    onClick: () => onTabChange('faqs'),
                    className: `flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeTab === 'faqs'
                        ? 'bg-white text-indigo-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`,
                  },
                  h(HelpCircle, { className: 'w-3.5 h-3.5 text-indigo-600' }),
                  'FAQs & Help'
                ),
              ]
            : [
                h(
                  'button',
                  {
                    key: 'admin_dashboard',
                    onClick: () => onTabChange('admin_dashboard'),
                    className: `flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeTab === 'admin_dashboard'
                        ? 'bg-white text-indigo-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`,
                  },
                  h(LayoutDashboard, { className: 'w-3.5 h-3.5 text-indigo-600' }),
                  'Complaint Queue'
                ),
                h(
                  'button',
                  {
                    key: 'analytics',
                    onClick: () => onTabChange('analytics'),
                    className: `flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeTab === 'analytics'
                        ? 'bg-white text-indigo-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`,
                  },
                  h(LayoutDashboard, { className: 'w-3.5 h-3.5 text-indigo-600' }),
                  'Analytics Dashboard'
                ),
              ]
        ),

      /* Right Actions (File Button & Account Profile) */
      currentUser &&
        h(
          'div',
          { className: 'flex items-center gap-2 sm:gap-3' },
          /* File Complaint Button (Student View) */
          currentRole === 'student' &&
            h(
              'button',
              {
                onClick: onOpenNewComplaintModal,
                className:
                  'flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95',
              },
              h(Plus, { className: 'w-3.5 h-3.5' }),
              h('span', { className: 'hidden sm:inline' }, 'File Complaint')
            ),

          /* Account Profile Pill Badge */
          h(
            'div',
            { className: 'flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs' },
            currentRole === 'student'
              ? h(GraduationCap, { className: 'w-4 h-4 text-indigo-600' })
              : h(UserCheck, { className: 'w-4 h-4 text-emerald-600' }),
            h(
              'div',
              { className: 'flex flex-col text-left leading-tight' },
              h('span', { className: 'font-extrabold text-slate-800 text-[11px]' }, currentUser.name),
              h(
                'span',
                { className: `text-[10px] font-semibold ${currentRole === 'admin' ? 'text-emerald-600' : 'text-indigo-600'}` },
                currentRole === 'admin' ? 'Grievance Admin' : `Student (${currentUser.studentRollNo || 'ID Verified'})`
              )
            )
          ),

          /* Logout Button */
          h(
            'button',
            {
              onClick: onLogout,
              title: 'Sign out of CampusVoice',
              className: 'p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer flex items-center gap-1 text-xs font-bold',
            },
            h(LogOut, { className: 'w-4 h-4' }),
            h('span', { className: 'hidden sm:inline text-[11px]' }, 'Exit')
          )
        )
    )
  );
};
