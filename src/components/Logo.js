import React from 'react';

const h = React.createElement;

export const Logo = ({ className = '', size = 'md', showText = true }) => {
  const sizeMap = {
    sm: { icon: 'w-7 h-7', text: 'text-base', lineGap: 'leading-none' },
    md: { icon: 'w-10 h-10', text: 'text-xl', lineGap: 'leading-snug' },
    lg: { icon: 'w-14 h-14', text: 'text-2xl', lineGap: 'leading-tight' },
    xl: { icon: 'w-20 h-20', text: 'text-3xl', lineGap: 'leading-tight' },
  };

  const { icon, text, lineGap } = sizeMap[size] || sizeMap.md;

  return h(
    'div',
    { className: `flex items-center gap-3 select-none ${className}` },
    h(
      'div',
      { className: `relative flex items-center justify-center text-blue-700 shrink-0 ${icon}` },
      h(
        'svg',
        {
          viewBox: '0 0 100 100',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          className: 'w-full h-full',
        },
        h('path', {
          d: 'M50 8C28 8 18 18 18 18V48C18 72 38 88 50 92C62 88 82 72 82 48V18C82 18 72 8 50 8Z',
          stroke: '#6366f1',
          strokeWidth: '8',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          fill: '#eef2ff',
        }),
        h('path', {
          d: 'M50 28C37.8497 28 28 36.5066 28 47C28 52.8837 31.0558 58.1189 35.8858 61.6496C34.5 66 30 68 30 68C30 68 36 68 41.5 64.5C44.1843 65.4674 47.0305 66 50 66C62.1503 66 72 57.4934 72 47C72 36.5066 62.1503 28 50 28Z',
          stroke: '#4f46e5',
          strokeWidth: '7',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          fill: '#ffffff',
        })
      )
    ),
    showText &&
      h(
        'div',
        { className: `flex flex-col font-bold tracking-tight text-slate-800 ${text} ${lineGap}` },
        h(
          'div',
          { className: 'flex items-center gap-1.5 leading-tight' },
          h('span', { className: 'text-slate-900 font-extrabold' }, 'Campus'),
          h('span', { className: 'text-indigo-600 font-extrabold' }, 'Voice')
        ),
        h(
          'span',
          { className: 'text-[10px] font-semibold tracking-wider text-slate-400 uppercase' },
          'Grievance Redressal'
        )
      )
  );
};
