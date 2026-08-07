import React, { useState } from 'react';
import { Logo } from './Logo.js';
import {
  ShieldCheck,
  GraduationCap,
  UserCheck,
  ArrowRight,
  Clock,
  Building,
  CheckCircle2,
  FileText,
  HelpCircle,
  BarChart3,
  Lock,
  Zap,
  Sparkles,
  PhoneCall,
  UserPlus,
  LogIn,
  Layers,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

const h = React.createElement;

export const LandingPage = ({
  onNavigateAuth, // (role: 'student'|'admin', mode: 'login'|'signup') => void
  onOpenFaqs,
}) => {
  const [activeDeptTab, setActiveDeptTab] = useState('hostel');

  const DEPT_HIGHLIGHTS = {
    hostel: {
      title: 'Hostel & Housing Cell',
      desc: 'Handles maintenance, room allocations, water supply, hygiene, and warden escalation.',
      sla: '24 Hours',
      resolvedRate: '98.2%',
      officer: 'Chief Warden Office',
    },
    academics: {
      title: 'Academics & Examination Wing',
      desc: 'Resolves evaluation discrepancies, re-totalling requests, exam hall passes, and grade sheets.',
      sla: '48 Hours',
      resolvedRate: '95.4%',
      officer: 'Dean of Academic Affairs',
    },
    mess: {
      title: 'Mess & Canteen Hygiene Committee',
      desc: 'Monitors food quality, mess sanitation, menu feedback, and drinking water testing.',
      sla: '12 Hours (Critical)',
      resolvedRate: '99.1%',
      officer: 'Student Mess Committee & Doctor',
    },
    it: {
      title: 'Campus IT & WiFi Infrastructure',
      desc: 'Manages fiber internet access, portal logins, lab equipment, and smart board issues.',
      sla: '24 Hours',
      resolvedRate: '97.0%',
      officer: 'Head of IT Services',
    },
    safety: {
      title: 'Anti-Ragging & Campus Safety Cell',
      desc: 'Immediate, zero-tolerance investigation for harassment, security concerns, and bullying.',
      sla: '6 Hours (Urgent)',
      resolvedRate: '100%',
      officer: 'Proctorial Board & Disciplinary Body',
    },
  };

  return h(
    'div',
    { className: 'space-y-12 pb-12' },

    /* Top Sticky Interactive Menu / Header for Public View */
    h(
      'header',
      { className: 'bg-white border-b border-slate-200/80 sticky top-0 z-40 backdrop-blur-md bg-white/95 rounded-2xl shadow-xs px-4 sm:px-6 py-3.5' },
      h(
        'div',
        { className: 'flex items-center justify-between gap-4 max-w-7xl mx-auto' },

        /* Brand */
        h(Logo, { size: 'sm' }),

        /* Nav Menu items */
        h(
          'nav',
          { className: 'hidden md:flex items-center gap-6 text-xs font-bold text-slate-600' },
          h('a', { href: '#overview', className: 'hover:text-indigo-600 transition-colors' }, 'Overview'),
          h('a', { href: '#how-it-works', className: 'hover:text-indigo-600 transition-colors' }, 'How It Works'),
          h('a', { href: '#departments', className: 'hover:text-indigo-600 transition-colors' }, 'Departments'),
          h('button', { onClick: onOpenFaqs, className: 'hover:text-indigo-600 transition-colors cursor-pointer' }, 'FAQs')
        ),

        /* Direct Auth Menu Options */
        h(
          'div',
          { className: 'flex items-center gap-2' },
          h(
            'button',
            {
              onClick: () => onNavigateAuth('student', 'login'),
              className: 'px-3 py-2 text-xs font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-all cursor-pointer flex items-center gap-1.5',
            },
            h(LogIn, { className: 'w-3.5 h-3.5 text-indigo-600' }),
            'Student Login'
          ),

          h(
            'button',
            {
              onClick: () => onNavigateAuth('student', 'signup'),
              className: 'px-3.5 py-2 text-xs font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5 active:scale-95',
            },
            h(UserPlus, { className: 'w-3.5 h-3.5' }),
            'Register'
          ),

          h(
            'button',
            {
              onClick: () => onNavigateAuth('admin', 'login'),
              className: 'hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition-all cursor-pointer shadow-2xs',
            },
            h(UserCheck, { className: 'w-3.5 h-3.5 text-emerald-400' }),
            'Grievance Admin'
          )
        )
      )
    ),

    /* HERO SECTION */
    h(
      'section',
      { id: 'overview', className: 'relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-3xl p-6 sm:p-12 shadow-xl border border-indigo-900/50' },
      h(
        'div',
        { className: 'relative z-10 max-w-3xl space-y-5' },

        h(
          'div',
          { className: 'inline-flex items-center gap-2 bg-white/15 text-indigo-100 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border border-white/10' },
          h(ShieldCheck, { className: 'w-4 h-4 text-emerald-300' }),
          'Official University Grievance Redressal Mechanism'
        ),

        h(
          'h1',
          { className: 'text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white' },
          'Your Voice Matters.',
          h('span', { className: 'block text-indigo-200 font-extrabold text-2xl sm:text-4xl mt-1' }, 'Transparent, SLA-Backed Campus Grievance Redressal.')
        ),

        h(
          'p',
          { className: 'text-xs sm:text-base text-indigo-100/90 leading-relaxed font-normal max-w-2xl' },
          'CampusVoice ensures every academic, hostel, infrastructure, or safety complaint is systematically logged, routed to grievance committees, and resolved within guaranteed SLA timeframes.'
        ),

        /* Action CTAs */
        h(
          'div',
          { className: 'pt-3 flex flex-wrap items-center gap-3' },
          h(
            'button',
            {
              onClick: () => onNavigateAuth('student', 'login'),
              className: 'flex items-center gap-2 bg-white hover:bg-slate-50 text-indigo-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-2xl shadow-lg transition-all cursor-pointer active:scale-95',
            },
            h(GraduationCap, { className: 'w-4 h-4 text-indigo-600' }),
            'File Complaint / Student Portal',
            h(ArrowRight, { className: 'w-4 h-4 text-indigo-600' })
          ),

          h(
            'button',
            {
              onClick: () => onNavigateAuth('admin', 'login'),
              className: 'flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm px-5 py-3 rounded-2xl transition-all cursor-pointer backdrop-blur-xs',
            },
            h(UserCheck, { className: 'w-4 h-4 text-emerald-300' }),
            'Grievance Admin Portal'
          )
        ),

        /* Trust Badges Bar */
        h(
          'div',
          { className: 'pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium text-indigo-100' },
          h(
            'div',
            { className: 'flex items-center gap-2' },
            h(CheckCircle2, { className: 'w-4 h-4 text-emerald-400 shrink-0' }),
            '100% Anonymous Option'
          ),
          h(
            'div',
            { className: 'flex flex-row items-center gap-2' },
            h(Clock, { className: 'w-4 h-4 text-amber-300 shrink-0' }),
            'SLA Overdue Tracking'
          ),
          h(
            'div',
            { className: 'flex items-center gap-2' },
            h(Lock, { className: 'w-4 h-4 text-sky-300 shrink-0' }),
            'Encrypted Audit Logs'
          ),
          h(
            'div',
            { className: 'flex items-center gap-2' },
            h(Zap, { className: 'w-4 h-4 text-yellow-300 shrink-0' }),
            'Auto Department Route'
          )
        )
      )
    ),

    /* METRICS / STATS SECTION */
    h(
      'section',
      { className: 'grid grid-cols-2 lg:grid-cols-4 gap-4' },

      h(
        'div',
        { className: 'bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1 text-center' },
        h('span', { className: 'text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block' }, 'Total Grievances Processed'),
        h('p', { className: 'text-3xl font-black text-indigo-600' }, '1,240+'),
        h('span', { className: 'text-[11px] text-slate-500 font-medium' }, 'All Departments Tracked')
      ),

      h(
        'div',
        { className: 'bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1 text-center' },
        h('span', { className: 'text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block' }, 'Average SLA Speed'),
        h('p', { className: 'text-3xl font-black text-amber-600' }, '28.4 Hrs'),
        h('span', { className: 'text-[11px] text-emerald-600 font-bold' }, 'Faster than target')
      ),

      h(
        'div',
        { className: 'bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1 text-center' },
        h('span', { className: 'text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block' }, 'Student Resolution Rate'),
        h('p', { className: 'text-3xl font-black text-emerald-600' }, '96.8%'),
        h('span', { className: 'text-[11px] text-slate-500 font-medium' }, 'Satisfactory Closure')
      ),

      h(
        'div',
        { className: 'bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-1 text-center' },
        h('span', { className: 'text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block' }, 'Active Committee Wings'),
        h('p', { className: 'text-3xl font-black text-slate-900' }, '8 Wings'),
        h('span', { className: 'text-[11px] text-slate-500 font-medium' }, 'Campus Officers')
      )
    ),

    /* HOW IT WORKS SECTION */
    h(
      'section',
      { id: 'how-it-works', className: 'bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6' },
      h(
        'div',
        { className: 'text-center space-y-2 max-w-xl mx-auto' },
        h(
          'span',
          { className: 'text-[11px] font-extrabold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100 inline-block' },
          'Transparent Process'
        ),
        h('h2', { className: 'text-2xl font-black text-slate-900' }, 'How CampusVoice Works'),
        h('p', { className: 'text-xs text-slate-500' }, 'From filing a ticket to official committee resolution in 4 simple steps.')
      ),

      h(
        'div',
        { className: 'grid grid-cols-1 md:grid-cols-4 gap-6 pt-4' },

        /* Step 1 */
        h(
          'div',
          { className: 'space-y-3 p-4 bg-slate-50/80 rounded-2xl border border-slate-200/60 relative' },
          h('span', { className: 'w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center' }, '01'),
          h('h3', { className: 'font-extrabold text-sm text-slate-900' }, '1. File Complaint'),
          h('p', { className: 'text-xs text-slate-600 leading-relaxed' }, 'Submit issues regarding hostel, exams, mess, or IT. Optionally choose Anonymous Mode for sensitive matters.')
        ),

        /* Step 2 */
        h(
          'div',
          { className: 'space-y-3 p-4 bg-slate-50/80 rounded-2xl border border-slate-200/60 relative' },
          h('span', { className: 'w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center' }, '02'),
          h('h3', { className: 'font-extrabold text-sm text-slate-900' }, '2. Auto SLA Target'),
          h('p', { className: 'text-xs text-slate-600 leading-relaxed' }, 'Your ticket is automatically assigned an SLA deadline (12h to 72h) based on severity level.')
        ),

        /* Step 3 */
        h(
          'div',
          { className: 'space-y-3 p-4 bg-slate-50/80 rounded-2xl border border-slate-200/60 relative' },
          h('span', { className: 'w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center' }, '03'),
          h('h3', { className: 'font-extrabold text-sm text-slate-900' }, '3. Committee Review'),
          h('p', { className: 'text-xs text-slate-600 leading-relaxed' }, 'Grievance Admin officers review evidence, add progress timeline logs, and update status in real-time.')
        ),

        /* Step 4 */
        h(
          'div',
          { className: 'space-y-3 p-4 bg-slate-50/80 rounded-2xl border border-slate-200/60 relative' },
          h('span', { className: 'w-8 h-8 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center justify-center' }, '04'),
          h('h3', { className: 'font-extrabold text-sm text-slate-900' }, '4. Resolution Issued'),
          h('p', { className: 'text-xs text-slate-600 leading-relaxed' }, 'Receive an official written response letter and rate the resolution quality directly on your dashboard.')
        )
      )
    ),

    /* DEPARTMENT WINGS INTERACTIVE PREVIEW */
    h(
      'section',
      { id: 'departments', className: 'space-y-6' },
      h(
        'div',
        { className: 'text-center space-y-2 max-w-xl mx-auto' },
        h(
          'span',
          { className: 'text-[11px] font-extrabold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 inline-block' },
          'Departmental Escalation Matrix'
        ),
        h('h2', { className: 'text-2xl font-black text-slate-900' }, 'Participating College Wings'),
        h('p', { className: 'text-xs text-slate-500' }, 'Explore dedicated redressal officers and target SLAs across college departments.')
      ),

      /* Dept Pills */
      h(
        'div',
        { className: 'flex items-center justify-center gap-2 overflow-x-auto pb-2' },
        Object.keys(DEPT_HIGHLIGHTS).map((key) =>
          h(
            'button',
            {
              key: key,
              onClick: () => setActiveDeptTab(key),
              className: `px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                activeDeptTab === key ? 'bg-indigo-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`,
            },
            DEPT_HIGHLIGHTS[key].title
          )
        )
      ),

      /* Dept Details Display Card */
      h(
        'div',
        { className: 'bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6 items-center' },

        h(
          'div',
          { className: 'md:col-span-2 space-y-3' },
          h('div', { className: 'flex items-center gap-2 text-indigo-600' }, h(Building, { className: 'w-5 h-5' }), h('span', { className: 'font-bold text-xs uppercase tracking-wider' }, DEPT_HIGHLIGHTS[activeDeptTab].officer)),
          h('h3', { className: 'text-xl font-black text-slate-900' }, DEPT_HIGHLIGHTS[activeDeptTab].title),
          h('p', { className: 'text-xs text-slate-600 leading-relaxed' }, DEPT_HIGHLIGHTS[activeDeptTab].desc)
        ),

        h(
          'div',
          { className: 'bg-slate-50 p-4 rounded-2xl border border-slate-200/60 space-y-3 text-xs font-semibold' },
          h(
            'div',
            { className: 'flex justify-between items-center' },
            h('span', { className: 'text-slate-500' }, 'Target SLA'),
            h('span', { className: 'font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200' }, DEPT_HIGHLIGHTS[activeDeptTab].sla)
          ),
          h(
            'div',
            { className: 'flex justify-between items-center' },
            h('span', { className: 'text-slate-500' }, 'Resolution Success Rate'),
            h('span', { className: 'font-bold text-emerald-600' }, DEPT_HIGHLIGHTS[activeDeptTab].resolvedRate)
          )
        )
      )
    ),

    /* BOTTOM CALL TO ACTION BANNER */
    h(
      'section',
      { className: 'bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl text-center space-y-5 relative overflow-hidden' },
      h('h2', { className: 'text-2xl sm:text-3xl font-black' }, 'Ready to Register or Sign In?'),
      h('p', { className: 'text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed' }, 'Access the official student complaint desk or sign in as a Grievance Admin officer.'),

      h(
        'div',
        { className: 'flex flex-wrap items-center justify-center gap-3 pt-2' },
        h(
          'button',
          {
            onClick: () => onNavigateAuth('student', 'signup'),
            className: 'bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-2 active:scale-95',
          },
          h(UserPlus, { className: 'w-4 h-4' }),
          'Register Student Account'
        ),

        h(
          'button',
          {
            onClick: () => onNavigateAuth('student', 'login'),
            className: 'bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-xs px-6 py-3 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-2 active:scale-95',
          },
          h(LogIn, { className: 'w-4 h-4 text-indigo-600' }),
          'Student Sign In'
        ),

        h(
          'button',
          {
            onClick: () => onNavigateAuth('admin', 'login'),
            className: 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 font-bold text-xs px-5 py-3 rounded-xl transition-all cursor-pointer flex items-center gap-2',
          },
          h(UserCheck, { className: 'w-4 h-4' }),
          'Grievance Admin Portal'
        )
      )
    ),

    /* EMERGENCY HELPLINES FOOTER */
    h(
      'div',
      { className: 'bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4 text-xs' },
      h(
        'div',
        { className: 'flex items-center gap-3' },
        h(PhoneCall, { className: 'w-5 h-5 text-rose-600' }),
        h(
          'div',
          null,
          h('span', { className: 'font-bold text-slate-800 block' }, 'Emergency Anti-Ragging & Campus Security Hotline'),
          h('span', { className: 'text-slate-500' }, '24/7 Toll-Free Support: 1800-180-5522 | Security Cell: Ext. 4004')
        )
      ),

      h(
        'button',
        {
          onClick: onOpenFaqs,
          className: 'px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer shrink-0',
        },
        'Read Grievance FAQs'
      )
    )
  );
};
