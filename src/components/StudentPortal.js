import React, { useState } from 'react';
import { StatusBadge } from './StatusBadge.js';
import {
  Search,
  Plus,
  ShieldCheck,
  Clock,
  ArrowRight,
  Lock,
  Building,
  FileCheck2,
  AlertCircle,
} from 'lucide-react';

const h = React.createElement;

export const StudentPortal = ({
  complaints = [],
  onSelectComplaint,
  onOpenNewModal,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredComplaints = complaints.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = selectedStatus === 'All' || c.status === selectedStatus;
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const totalSubmitted = complaints.length;
  const inProgress = complaints.filter((c) => c.status === 'In Progress' || c.status === 'Under Review').length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;

  return h(
    'div',
    { className: 'space-y-6 max-w-7xl mx-auto' },

    /* Welcome Banner */
    h(
      'div',
      { className: 'bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-xs relative overflow-hidden' },
      h(
        'div',
        { className: 'relative z-10 max-w-2xl space-y-3' },
        h(
          'div',
          { className: 'inline-flex items-center gap-2 bg-white/15 text-indigo-100 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xs' },
          h(ShieldCheck, { className: 'w-4 h-4 text-emerald-300' }),
          'Official Student Grievance Portal'
        ),
        h('h1', { className: 'text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight' }, 'Campus Grievance Redressal'),
        h(
          'p',
          { className: 'text-xs sm:text-sm text-indigo-100/90 leading-relaxed max-w-xl font-normal' },
          'A transparent, SLA-backed complaint resolution service. Submit academic, hostel, infrastructure, or safety concerns with real-time status tracking & anonymous submission options.'
        ),
        h(
          'div',
          { className: 'pt-2 flex flex-wrap items-center gap-3' },
          h(
            'button',
            {
              onClick: onOpenNewModal,
              className: 'flex items-center gap-2 bg-white hover:bg-slate-50 text-indigo-900 font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer active:scale-95',
            },
            h(Plus, { className: 'w-4 h-4 text-indigo-600' }),
            'File New Complaint'
          )
        )
      ),

      /* Quick Stats Cards inside Banner */
      h(
        'div',
        { className: 'mt-6 sm:mt-0 sm:absolute sm:right-6 sm:top-1/2 sm:-translate-y-1/2 flex flex-row sm:flex-col gap-2.5 z-10' },
        h(
          'div',
          { className: 'bg-white/10 backdrop-blur-md border border-white/15 p-3.5 rounded-xl text-center min-w-[110px]' },
          h('span', { className: 'text-2xl font-black text-white block' }, totalSubmitted),
          h('span', { className: 'text-[10px] font-medium text-indigo-200 block uppercase tracking-wider mt-0.5' }, 'Total Filed')
        ),
        h(
          'div',
          { className: 'bg-white/10 backdrop-blur-md border border-white/15 p-3.5 rounded-xl text-center min-w-[110px]' },
          h('span', { className: 'text-2xl font-black text-amber-300 block' }, inProgress),
          h('span', { className: 'text-[10px] font-medium text-amber-200 block uppercase tracking-wider mt-0.5' }, 'In Progress')
        ),
        h(
          'div',
          { className: 'bg-white/10 backdrop-blur-md border border-white/15 p-3.5 rounded-xl text-center min-w-[110px]' },
          h('span', { className: 'text-2xl font-black text-emerald-300 block' }, resolved),
          h('span', { className: 'text-[10px] font-medium text-emerald-200 block uppercase tracking-wider mt-0.5' }, 'Resolved')
        )
      )
    ),

    /* Filter Toolbar */
    h(
      'div',
      { className: 'bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3' },
      h(
        'div',
        { className: 'flex flex-col sm:flex-row items-center gap-3 justify-between' },
        /* Search Bar */
        h(
          'div',
          { className: 'relative w-full sm:w-80' },
          h(Search, { className: 'w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2' }),
          h('input', {
            type: 'text',
            value: searchTerm,
            onChange: (e) => setSearchTerm(e.target.value),
            placeholder: 'Search ticket ID or keyword...',
            className: 'w-full text-xs pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none font-medium',
          })
        ),

        /* Status Filter Pills */
        h(
          'div',
          { className: 'flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0' },
          ['All', 'Submitted', 'Under Review', 'In Progress', 'Resolved'].map((status) =>
            h(
              'button',
              {
                key: status,
                onClick: () => setSelectedStatus(status),
                className: `px-3.5 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                  selectedStatus === status
                    ? 'bg-indigo-600 text-white font-bold shadow-2xs'
                    : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/80'
                }`,
              },
              status
            )
          )
        )
      )
    ),

    /* Complaints List */
    h(
      'div',
      { className: 'space-y-3' },
      h(
        'div',
        { className: 'flex items-center justify-between px-1' },
        h('span', { className: 'text-xs font-bold text-slate-500 uppercase tracking-wider' }, `Complaints & Service Tickets (${filteredComplaints.length})`),
        h('span', { className: 'text-xs font-semibold text-indigo-600' }, 'Click ticket to view response logs')
      ),

      filteredComplaints.length === 0
        ? h(
            'div',
            { className: 'bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center space-y-3 shadow-2xs' },
            h(FileCheck2, { className: 'w-10 h-10 text-slate-300 mx-auto' }),
            h('h3', { className: 'text-sm font-bold text-slate-800' }, 'No Complaints Found'),
            h('p', { className: 'text-xs text-slate-500 max-w-sm mx-auto' }, "You haven't filed any complaints matching this filter."),
            h(
              'button',
              {
                onClick: onOpenNewModal,
                className: 'inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4 py-2 rounded-xl shadow-2xs',
              },
              h(Plus, { className: 'w-4 h-4' }),
              'File Complaint Now'
            )
          )
        : filteredComplaints.map((c) => {
            const isOverdue = new Date(c.slaDeadline).getTime() < Date.now() && c.status !== 'Resolved';

            return h(
              'div',
              {
                key: c.id,
                onClick: () => onSelectComplaint(c),
                className: 'bg-white border border-slate-200/80 hover:border-indigo-300 rounded-2xl p-5 transition-all cursor-pointer shadow-2xs hover:shadow-xs group relative overflow-hidden',
              },
              h(
                'div',
                { className: 'flex flex-col sm:flex-row sm:items-center justify-between gap-3' },
                h(
                  'div',
                  { className: 'space-y-2 flex-1' },
                  h(
                    'div',
                    { className: 'flex flex-wrap items-center gap-2' },
                    h('span', { className: 'text-xs font-mono font-bold bg-slate-100 text-indigo-700 px-2 py-0.5 rounded-md border border-slate-200/60' }, c.ticketId),
                    h(StatusBadge, { status: c.status }),
                    h(StatusBadge, { severity: c.severity }),

                    c.isAnonymous
                      ? h(
                          'span',
                          { className: 'inline-flex items-center gap-1 text-[10px] font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-100' },
                          h(Lock, { className: 'w-3 h-3 text-indigo-600' }),
                          ' Anonymous'
                        )
                      : h('span', { className: 'text-xs font-medium text-slate-400' }, `by ${c.studentName}`)
                  ),

                  h('h3', { className: 'text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors' }, c.title),
                  h('p', { className: 'text-xs text-slate-600 line-clamp-2 leading-relaxed' }, c.description),

                  h(
                    'div',
                    { className: 'flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-1' },
                    h('span', { className: 'font-semibold text-slate-600' }, c.category),
                    h('span', null, '•'),
                    h('span', { className: 'flex items-center gap-1 text-slate-500' }, h(Building, { className: 'w-3.5 h-3.5 text-slate-400' }), c.department),
                    h('span', null, '•'),
                    h('span', { className: 'flex items-center gap-1 text-slate-400 font-medium' }, h(Clock, { className: 'w-3.5 h-3.5 text-slate-400' }), new Date(c.createdAt).toLocaleDateString())
                  )
                ),

                /* Right Status & Arrow */
                h(
                  'div',
                  { className: 'flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100 shrink-0 gap-2' },
                  isOverdue &&
                    h(
                      'span',
                      { className: 'bg-rose-50 text-rose-700 font-bold text-[10px] px-2 py-0.5 rounded-full border border-rose-200 flex items-center gap-1' },
                      h(AlertCircle, { className: 'w-3 h-3 text-rose-600' }),
                      ' SLA Overdue'
                    ),
                  h(
                    'span',
                    { className: 'text-xs font-semibold text-indigo-600 group-hover:translate-x-1 transition-transform flex items-center gap-1' },
                    'View Details',
                    h(ArrowRight, { className: 'w-3.5 h-3.5' })
                  )
                )
              )
            );
          })
    )
  );
};
