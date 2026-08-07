import React from 'react';

const h = React.createElement;

export const Timeline = ({ currentStatus, history = [] }) => {
  const steps = ['Submitted', 'Under Review', 'In Progress', 'Resolved'];

  const getStepIndex = (st) => {
    if (st === 'Rejected') return -1;
    return steps.indexOf(st);
  };

  const currentIndex = getStepIndex(currentStatus);

  return h(
    'div',
    { className: 'bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80 space-y-4' },
    h('div', { className: 'text-[11px] font-bold text-slate-400 uppercase tracking-wider' }, 'Grievance Resolution Progress'),

    currentStatus === 'Rejected'
      ? h(
          'div',
          { className: 'bg-rose-50 border border-rose-200 rounded-xl p-3 text-rose-800 text-xs font-semibold' },
          'This complaint was reviewed and marked as Rejected by the Grievance Cell.'
        )
      : h(
          'div',
          { className: 'relative flex items-center justify-between' },
          h('div', { className: 'absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-0 rounded-full' }),
          h('div', {
            className: 'absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-indigo-600 transition-all duration-500 -z-0 rounded-full',
            style: { width: `${(Math.max(0, currentIndex) / (steps.length - 1)) * 100}%` },
          }),
          steps.map((step, idx) => {
            const isDone = idx <= currentIndex;
            const isCurrent = idx === currentIndex;

            return h(
              'div',
              { key: step, className: 'relative z-10 flex flex-col items-center' },
              h(
                'div',
                {
                  className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isDone ? 'bg-indigo-600 text-white shadow-2xs' : 'bg-slate-200 text-slate-500'
                  } ${isCurrent ? 'ring-4 ring-indigo-100 scale-110' : ''}`,
                },
                isDone ? '✓' : idx + 1
              ),
              h(
                'span',
                {
                  className: `text-[10px] font-semibold mt-1.5 whitespace-nowrap ${
                    isCurrent ? 'text-indigo-700 font-bold' : isDone ? 'text-slate-800' : 'text-slate-400'
                  }`,
                },
                step
              )
            )
          })
        ),

    history.length > 0 &&
      h(
        'div',
        { className: 'pt-3 border-t border-slate-200/60 space-y-2' },
        h('span', { className: 'text-[10px] font-bold text-slate-400 uppercase tracking-wider block' }, 'Status Audit Logs'),
        h(
          'div',
          { className: 'space-y-1.5' },
          history.map((item, idx) =>
            h(
              'div',
              { key: idx, className: 'text-xs flex items-start justify-between bg-white p-2.5 rounded-xl border border-slate-200/60 font-mono' },
              h(
                'div',
                null,
                h('span', { className: 'font-bold text-slate-800' }, item.status),
                item.note && h('p', { className: 'text-[11px] font-sans text-slate-500 mt-0.5' }, item.note)
              ),
              h(
                'div',
                { className: 'text-right text-[10px] text-slate-400 shrink-0 ml-2' },
                h('div', { className: 'font-semibold text-slate-600' }, item.updatedBy),
                h('div', null, new Date(item.timestamp).toLocaleDateString())
              )
            )
          )
        )
      )
  );
};
