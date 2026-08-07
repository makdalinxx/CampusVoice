import React, { useState } from 'react';
import { CATEGORIES, DEPARTMENTS } from '../data/mockData.js';
import {
  X,
  Sparkles,
  Paperclip,
  Lock,
  Building,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const h = React.createElement;

export const NewComplaintModal = ({
  isOpen,
  onClose,
  onSubmitSuccess,
  currentUser,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [severity, setSeverity] = useState('Medium');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [location, setLocation] = useState('');
  const [attachments, setAttachments] = useState([]);

  // AI enhancement state
  const [isAnalyzingAi, setIsAnalyzingAi] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  if (!isOpen) return null;

  const handleAiEnhance = async () => {
    if (!title && !description) {
      setErrorMsg('Please enter a brief title or description first before using AI.');
      return;
    }

    setIsAnalyzingAi(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });

      const data = await res.json();
      if (data.success && data.analysis) {
        setAiAnalysis(data.analysis);
        if (data.analysis.refinedTitle) setTitle(data.analysis.refinedTitle);
        if (data.analysis.polishedDescription) setDescription(data.analysis.polishedDescription);
        if (data.analysis.suggestedCategory && CATEGORIES.includes(data.analysis.suggestedCategory)) {
          setCategory(data.analysis.suggestedCategory);
        }
        if (data.analysis.suggestedDepartment && DEPARTMENTS.includes(data.analysis.suggestedDepartment)) {
          setDepartment(data.analysis.suggestedDepartment);
        }
        if (data.analysis.suggestedSeverity) setSeverity(data.analysis.suggestedSeverity);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to run AI enhancement. You can proceed manually.');
    } finally {
      setIsAnalyzingAi(false);
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    const newAtts = files.map((f) => ({
      name: f.name,
      size: `${(f.size / 1024).toFixed(1)} KB`,
      url: '#',
    }));
    setAttachments((prev) => [...prev, ...newAtts]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setErrorMsg('Title and detailed grievance description are required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const payload = {
        title,
        description,
        category,
        department,
        severity,
        isAnonymous,
        studentName: currentUser?.name || 'Student',
        studentRollNo: currentUser?.studentRollNo || 'CS2026-001',
        studentEmail: currentUser?.email || 'student@college.edu',
        location,
        attachments,
      };

      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        onSubmitSuccess();
        onClose();
        // Reset form
        setTitle('');
        setDescription('');
        setAiAnalysis(null);
        setAttachments([]);
      } else {
        setErrorMsg(data.message || 'Failed to submit grievance.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network error. Failed to post complaint.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return h(
    'div',
    { className: 'fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4' },
    h(
      'div',
      { className: 'relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800 my-8' },
      /* Header */
      h(
        'div',
        { className: 'bg-gradient-to-r from-slate-900 to-indigo-950 p-6 text-white flex items-center justify-between' },
        h(
          'div',
          { className: 'space-y-1' },
          h('h2', { className: 'text-lg font-extrabold flex items-center gap-2' }, 'File Official Campus Grievance'),
          h('p', { className: 'text-xs text-slate-300' }, 'All complaints are tracked with strict SLA timelines & assigned officer accountability.')
        ),
        h(
          'button',
          {
            onClick: onClose,
            className: 'w-8 h-8 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer',
          },
          h(X, { className: 'w-4 h-4' })
        )
      ),

      /* Form Body */
      h(
        'form',
        { onSubmit: handleSubmit, className: 'p-6 space-y-4 text-xs' },

        errorMsg &&
          h(
            'div',
            { className: 'p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-semibold flex items-center gap-2' },
            h(AlertCircle, { className: 'w-4 h-4 text-rose-600 shrink-0' }),
            h('span', null, errorMsg)
          ),

        /* Anonymous Toggle Banner */
        h(
          'div',
          { className: 'bg-indigo-50/80 border border-indigo-100 p-3.5 rounded-2xl flex items-center justify-between gap-3' },
          h(
            'div',
            { className: 'flex items-center gap-2.5' },
            h(Lock, { className: 'w-4 h-4 text-indigo-600 shrink-0' }),
            h(
              'div',
              null,
              h('span', { className: 'font-bold text-indigo-900 block' }, 'Submit Anonymously'),
              h('span', { className: 'text-[10px] text-indigo-700/80 block' }, 'Your roll number & identity will be masked from grievance officers.')
            )
          ),
          h('input', {
            type: 'checkbox',
            checked: isAnonymous,
            onChange: (e) => setIsAnonymous(e.target.checked),
            className: 'w-4 h-4 accent-indigo-600 rounded cursor-pointer',
          })
        ),

        /* Title + AI Enhance Button */
        h(
          'div',
          { className: 'space-y-1' },
          h(
            'div',
            { className: 'flex items-center justify-between' },
            h('label', { className: 'font-bold text-slate-700' }, 'Complaint Title *'),
            h(
              'button',
              {
                type: 'button',
                onClick: handleAiEnhance,
                disabled: isAnalyzingAi,
                className:
                  'flex items-center gap-1 text-[11px] font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 px-2.5 py-1 rounded-lg transition-colors cursor-pointer',
              },
              isAnalyzingAi ? h(Loader2, { className: 'w-3 h-3 animate-spin' }) : h(Sparkles, { className: 'w-3 h-3 text-indigo-600' }),
              'Auto-Categorize & Enhance with AI'
            )
          ),
          h('input', {
            type: 'text',
            required: true,
            value: title,
            onChange: (e) => setTitle(e.target.value),
            placeholder: 'e.g., Water leakage in Hostel Block B, Room 304',
            className: 'w-full p-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none font-medium text-slate-800',
          })
        ),

        /* Category & Department Grid */
        h(
          'div',
          { className: 'grid grid-cols-1 sm:grid-cols-2 gap-3' },
          h(
            'div',
            { className: 'space-y-1' },
            h('label', { className: 'font-bold text-slate-700' }, 'Grievance Category *'),
            h(
              'select',
              {
                value: category,
                onChange: (e) => setCategory(e.target.value),
                className: 'w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white outline-none font-medium text-slate-800',
              },
              CATEGORIES.map((cat) => h('option', { key: cat, value: cat }, cat))
            )
          ),

          h(
            'div',
            { className: 'space-y-1' },
            h('label', { className: 'font-bold text-slate-700' }, 'Assigned Department'),
            h(
              'select',
              {
                value: department,
                onChange: (e) => setDepartment(e.target.value),
                className: 'w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white outline-none font-medium text-slate-800',
              },
              DEPARTMENTS.map((dept) => h('option', { key: dept, value: dept }, dept))
            )
          )
        ),

        /* Description */
        h(
          'div',
          { className: 'space-y-1' },
          h('label', { className: 'font-bold text-slate-700' }, 'Detailed Grievance Statement *'),
          h('textarea', {
            rows: 4,
            required: true,
            value: description,
            onChange: (e) => setDescription(e.target.value),
            placeholder: 'Provide clear facts, date of incident, affected students, or specific location details...',
            className: 'w-full p-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none font-medium text-slate-800 leading-relaxed',
          })
        ),

        /* Severity + Location Grid */
        h(
          'div',
          { className: 'grid grid-cols-1 sm:grid-cols-2 gap-3' },
          h(
            'div',
            { className: 'space-y-1' },
            h('label', { className: 'font-bold text-slate-700' }, 'Urgency / Severity Level'),
            h(
              'select',
              {
                value: severity,
                onChange: (e) => setSeverity(e.target.value),
                className: 'w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white outline-none font-medium text-slate-800',
              },
              h('option', { value: 'Low' }, 'Low (72 hr SLA)'),
              h('option', { value: 'Medium' }, 'Medium (48 hr SLA)'),
              h('option', { value: 'High' }, 'High (24 hr SLA)'),
              h('option', { value: 'Critical' }, 'Critical (12 hr Emergency SLA)')
            )
          ),

          h(
            'div',
            { className: 'space-y-1' },
            h('label', { className: 'font-bold text-slate-700' }, 'Location / Building'),
            h('input', {
              type: 'text',
              value: location,
              onChange: (e) => setLocation(e.target.value),
              placeholder: 'e.g., Hostel Block B / CS Lab 2',
              className: 'w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white outline-none font-medium text-slate-800',
            })
          )
        ),

        /* Attachments */
        h(
          'div',
          { className: 'space-y-2 pt-1' },
          h('label', { className: 'font-bold text-slate-700 block' }, 'Attach Proof / Photo Evidence (Optional)'),
          h(
            'div',
            { className: 'flex items-center gap-3' },
            h(
              'label',
              { className: 'inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors' },
              h(Paperclip, { className: 'w-3.5 h-3.5 text-indigo-600' }),
              'Choose Files',
              h('input', { type: 'file', multiple: true, onChange: handleFileUpload, className: 'hidden' })
            ),
            attachments.length > 0 &&
              h(
                'span',
                { className: 'text-[11px] font-semibold text-emerald-600 flex items-center gap-1' },
                h(CheckCircle2, { className: 'w-3.5 h-3.5' }),
                `${attachments.length} file(s) attached`
              )
          )
        ),

        /* Action Footer */
        h(
          'div',
          { className: 'pt-4 border-t border-slate-200/80 flex items-center justify-end gap-3' },
          h(
            'button',
            {
              type: 'button',
              onClick: onClose,
              className: 'px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs cursor-pointer',
            },
            'Cancel'
          ),
          h(
            'button',
            {
              type: 'submit',
              disabled: isSubmitting,
              className:
                'flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs shadow-2xs transition-all cursor-pointer disabled:opacity-50',
            },
            isSubmitting ? h(Loader2, { className: 'w-4 h-4 animate-spin' }) : h(Send, { className: 'w-4 h-4' }),
            'Submit Grievance'
          )
        )
      )
    )
  );
};
