import React, { useState } from 'react';
import { MOCK_FAQS } from '../data/mockData.js';
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

const h = React.createElement;

export const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return h(
    'div',
    { className: 'space-y-6 max-w-4xl mx-auto' },
    h(
      'div',
      { className: 'bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2' },
      h(
        'div',
        { className: 'inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold' },
        h(ShieldCheck, { className: 'w-4 h-4 text-indigo-600' }),
        'Help & Knowledge Base'
      ),
      h('h1', { className: 'text-2xl font-extrabold text-slate-900' }, 'Frequently Asked Questions (FAQs)'),
      h(
        'p',
        { className: 'text-xs text-slate-500 leading-relaxed' },
        'Everything you need to know about college grievance redressal policies, confidentiality guarantees, SLA guidelines, and escalations.'
      )
    ),

    h(
      'div',
      { className: 'space-y-3' },
      MOCK_FAQS.map((faq, index) => {
        const isOpen = openIdx === index;
        return h(
          'div',
          {
            key: faq.id,
            className: 'bg-white border border-slate-200/80 rounded-2xl overflow-hidden transition-all shadow-2xs',
          },
          h(
            'button',
            {
              onClick: () => setOpenIdx(isOpen ? null : index),
              className: 'w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors',
            },
            h(
              'div',
              { className: 'flex items-center gap-3' },
              h(HelpCircle, { className: 'w-5 h-5 text-indigo-600 shrink-0' }),
              h('span', { className: 'text-xs sm:text-sm font-bold text-slate-800' }, faq.question)
            ),
            isOpen ? h(ChevronUp, { className: 'w-4 h-4 text-slate-400 shrink-0' }) : h(ChevronDown, { className: 'w-4 h-4 text-slate-400 shrink-0' })
          ),
          isOpen &&
            h(
              'div',
              { className: 'px-5 pb-5 text-xs text-slate-600 border-t border-slate-100 pt-3 leading-relaxed font-medium bg-slate-50/50' },
              faq.answer
            )
        );
      })
    )
  );
};
