import React from 'react';

const h = React.createElement;

export const StatusBadge = ({ status, severity, size = 'md' }) => {
  const pad = size === 'sm' ? 'px-2 py-0.5 text-[10px] font-bold rounded-full' : 'px-2.5 py-1 text-xs font-bold rounded-full';

  if (status) {
    const statusStyles = {
      Submitted: 'bg-sky-50 text-sky-700 border border-sky-200/80',
      'Under Review': 'bg-amber-50 text-amber-700 border border-amber-200/80',
      'In Progress': 'bg-indigo-50 text-indigo-700 border border-indigo-200/80',
      Resolved: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
      Rejected: 'bg-rose-50 text-rose-700 border border-rose-200/80',
    };

    const dotColor =
      status === 'Resolved'
        ? 'bg-emerald-500'
        : status === 'In Progress'
        ? 'bg-indigo-500'
        : status === 'Under Review'
        ? 'bg-amber-500'
        : status === 'Rejected'
        ? 'bg-rose-500'
        : 'bg-sky-500';

    return h(
      'span',
      { className: `inline-flex items-center gap-1.5 ${pad} ${statusStyles[status] || 'bg-slate-100 text-slate-700'}` },
      h('span', { className: `w-1.5 h-1.5 rounded-full ${dotColor}` }),
      status
    );
  }

  if (severity) {
    const severityStyles = {
      Low: 'bg-slate-100 text-slate-600 border border-slate-200',
      Medium: 'bg-amber-50 text-amber-700 border border-amber-200/80',
      High: 'bg-orange-50 text-orange-700 border border-orange-200/80',
      Critical: 'bg-rose-50 text-rose-700 border border-rose-200/80 font-bold',
    };

    return h(
      'span',
      { className: `inline-flex items-center gap-1 ${pad} ${severityStyles[severity] || 'bg-slate-100 text-slate-700'}` },
      severity === 'Critical' && h('span', { className: 'animate-pulse w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mr-0.5' }),
      `${severity} Priority`
    );
  }

  return null;
};
