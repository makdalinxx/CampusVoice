import React, { useState } from 'react';
import { StatusBadge } from './StatusBadge.js';
import { Timeline } from './Timeline.js';
import { DEPARTMENTS } from '../data/mockData.js';
import {
  X,
  MessageSquare,
  Sparkles,
  Paperclip,
  Building,
  User,
  Clock,
  Send,
  Star,
  CheckCircle,
  AlertCircle,
  Loader2,
  Lock,
} from 'lucide-react';

const h = React.createElement;

export const ComplaintDetailDrawer = ({
  complaint,
  currentRole,
  onClose,
  onRefresh,
}) => {
  const [commentText, setCommentText] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  // Admin status update state
  const [newDept, setNewDept] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  // AI Response generator
  const [isGeneratingAiResponse, setIsGeneratingAiResponse] = useState(false);

  // Student satisfaction feedback
  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');
  const [isSubmittingRating, setIsSubmittingRating] = useState(false);

  if (!complaint) return null;

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setIsSubmittingComment(true);
    try {
      await fetch(`/api/complaints/${complaint.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: currentRole === 'student' ? (complaint.isAnonymous ? 'Student' : complaint.studentName) : 'Grievance Officer',
          role: currentRole === 'student' ? 'Student' : 'Admin',
          content: commentText,
          isInternalNote: isInternal,
        }),
      });
      setCommentText('');
      onRefresh();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleUpdateStatus = async (statusToSet) => {
    setIsUpdatingStatus(true);
    try {
      await fetch(`/api/complaints/${complaint.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: statusToSet,
          department: newDept || complaint.department,
          statusNote: statusNote || `Status changed to ${statusToSet}`,
          updatedBy: 'Grievance Cell Admin',
        }),
      });
      setStatusNote('');
      onRefresh();
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleGenerateAiResponse = async () => {
    setIsGeneratingAiResponse(true);
    try {
      const res = await fetch('/api/ai/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          complaintTitle: complaint.title,
          complaintDescription: complaint.description,
          department: complaint.department,
          currentStatus: complaint.status,
          adminInstructions: statusNote,
        }),
      });
      const data = await res.json();
      if (data.success && data.suggestedResponse) {
        setCommentText(data.suggestedResponse);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAiResponse(false);
    }
  };

  const handleRatingSubmit = async () => {
    setIsSubmittingRating(true);
    try {
      await fetch(`/api/complaints/${complaint.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          satisfactionRating: rating,
          feedbackComment: feedbackText,
        }),
      });
      onRefresh();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingRating(false);
    }
  };

  const isOverdue = new Date(complaint.slaDeadline).getTime() < Date.now() && complaint.status !== 'Resolved';

  return h(
    'div',
    { className: 'fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex justify-end' },
    h(
      'div',
      { className: 'relative w-full max-w-2xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-y-auto text-slate-800' },

      /* Header */
      h(
        'div',
        { className: 'sticky top-0 z-20 bg-slate-50/90 backdrop-blur-md border-b border-slate-200/80 p-5 flex items-center justify-between' },
        h(
          'div',
          null,
          h(
            'div',
            { className: 'flex items-center gap-2' },
            h('span', { className: 'text-xs font-mono font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md border border-indigo-100' }, complaint.ticketId),
            h(StatusBadge, { status: complaint.status }),
            h(StatusBadge, { severity: complaint.severity })
          ),
          h('h2', { className: 'text-base font-extrabold text-slate-900 mt-1 line-clamp-1' }, complaint.title)
        ),
        h(
          'button',
          {
            onClick: onClose,
            className: 'w-8 h-8 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full flex items-center justify-center transition-colors cursor-pointer',
          },
          h(X, { className: 'w-4 h-4' })
        )
      ),

      /* Body Content */
      h(
        'div',
        { className: 'p-6 space-y-6 flex-1' },

        /* Overdue SLA Banner */
        isOverdue &&
          h(
            'div',
            { className: 'bg-rose-50 border border-rose-200/80 rounded-xl p-3 text-rose-700 text-xs font-semibold flex items-center gap-2' },
            h(AlertCircle, { className: 'w-4 h-4 text-rose-600 shrink-0' }),
            h('span', null, `SLA Target Breached: Resolution deadline was ${new Date(complaint.slaDeadline).toLocaleDateString()}`)
          ),

        /* Timeline */
        h(Timeline, { currentStatus: complaint.status, history: complaint.statusHistory }),

        /* Complaint Overview Card */
        h(
          'div',
          { className: 'bg-slate-50/80 rounded-2xl border border-slate-200/80 p-4 space-y-3' },
          h('h3', { className: 'text-[11px] font-bold text-slate-400 uppercase tracking-wider' }, 'Statement Details'),
          h('p', { className: 'text-xs font-medium text-slate-800 whitespace-pre-wrap leading-relaxed' }, complaint.description),

          /* Metadata Grid */
          h(
            'div',
            { className: 'grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-200/60 text-xs font-mono' },
            h(
              'div',
              null,
              h('span', { className: 'text-slate-400 block text-[10px] font-semibold uppercase' }, 'Category'),
              h('span', { className: 'font-bold text-slate-800' }, complaint.category)
            ),
            h(
              'div',
              null,
              h('span', { className: 'text-slate-400 block text-[10px] font-semibold uppercase' }, 'Assigned Dept'),
              h('span', { className: 'font-bold text-slate-800' }, complaint.department)
            ),
            h(
              'div',
              null,
              h('span', { className: 'text-slate-400 block text-[10px] font-semibold uppercase' }, 'Location'),
              h('span', { className: 'font-bold text-slate-800 flex items-center gap-1' }, h(Building, { className: 'w-3 h-3 text-slate-400' }), complaint.location || 'N/A')
            ),
            h(
              'div',
              null,
              h('span', { className: 'text-slate-400 block text-[10px] font-semibold uppercase' }, 'Submitted By'),
              h(
                'span',
                { className: 'font-bold text-slate-800 flex items-center gap-1' },
                complaint.isAnonymous
                  ? [h(Lock, { key: 'ic', className: 'w-3 h-3 text-indigo-600' }), ' Anonymous']
                  : [h(User, { key: 'ic', className: 'w-3 h-3 text-slate-400' }), ` ${complaint.studentName}`]
              )
            ),
            h(
              'div',
              null,
              h('span', { className: 'text-slate-400 block text-[10px] font-semibold uppercase' }, 'Target SLA'),
              h('span', { className: 'font-bold text-slate-800 flex items-center gap-1' }, h(Clock, { className: 'w-3 h-3 text-slate-400' }), new Date(complaint.slaDeadline).toLocaleDateString())
            )
          ),

          /* Attachments */
          complaint.attachments &&
            complaint.attachments.length > 0 &&
            h(
              'div',
              { className: 'pt-3 border-t border-slate-200/60' },
              h('span', { className: 'text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1' }, 'Evidence & Proof Attachments'),
              h(
                'div',
                { className: 'flex flex-wrap gap-2' },
                complaint.attachments.map((att, i) =>
                  h(
                    'a',
                    {
                      key: i,
                      href: att.url,
                      target: '_blank',
                      rel: 'noreferrer',
                      className: 'inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-indigo-300 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors shadow-2xs',
                    },
                    h(Paperclip, { className: 'w-3.5 h-3.5 text-indigo-600' }),
                    h('span', null, att.name),
                    h('span', { className: 'text-slate-400 text-[10px] font-mono' }, `(${att.size})`)
                  )
                )
              )
            )
        ),

        /* Admin Management Toolbar */
        currentRole === 'admin' &&
          h(
            'div',
            { className: 'bg-indigo-50/50 rounded-2xl border border-indigo-100 p-4 space-y-3' },
            h(
              'div',
              { className: 'flex items-center justify-between' },
              h('h3', { className: 'text-xs font-bold text-indigo-900 uppercase tracking-wider' }, 'Admin Control & Workflow'),
              h('span', { className: 'text-[10px] font-bold text-indigo-600 uppercase tracking-wider' }, 'Official Actions')
            ),

            h(
              'div',
              { className: 'flex flex-wrap items-center gap-2' },
              h(
                'button',
                {
                  onClick: () => handleUpdateStatus('Under Review'),
                  className: 'px-3 py-1.5 bg-amber-50 border border-amber-200/80 rounded-xl text-amber-800 text-xs font-bold hover:bg-amber-100 transition-colors cursor-pointer',
                },
                'Mark Under Review'
              ),
              h(
                'button',
                {
                  onClick: () => handleUpdateStatus('In Progress'),
                  className: 'px-3 py-1.5 bg-indigo-50 border border-indigo-200/80 rounded-xl text-indigo-800 text-xs font-bold hover:bg-indigo-100 transition-colors cursor-pointer',
                },
                'Mark In Progress'
              ),
              h(
                'button',
                {
                  onClick: () => handleUpdateStatus('Resolved'),
                  className: 'px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-2xs',
                },
                'Mark Resolved'
              ),
              h(
                'button',
                {
                  onClick: () => handleUpdateStatus('Rejected'),
                  className: 'px-3 py-1.5 bg-rose-50 border border-rose-200/80 rounded-xl text-rose-800 text-xs font-bold hover:bg-rose-100 transition-colors cursor-pointer',
                },
                'Reject Complaint'
              )
            ),

            h(
              'div',
              { className: 'pt-2' },
              h('label', { className: 'block text-xs font-bold text-slate-700 mb-1' }, 'Update Department Re-Assignment'),
              h(
                'select',
                {
                  value: newDept || complaint.department,
                  onChange: (e) => setNewDept(e.target.value),
                  className: 'w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 font-medium outline-none',
                },
                DEPARTMENTS.map((d) => h('option', { key: d, value: d }, d))
              )
            )
          ),

        /* Discussion & Response Thread */
        h(
          'div',
          { className: 'space-y-4' },
          h(
            'h3',
            { className: 'text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5' },
            h(MessageSquare, { className: 'w-4 h-4 text-indigo-600' }),
            `Communication & Updates (${complaint.comments ? complaint.comments.length : 0})`
          ),

          /* Comment List */
          h(
            'div',
            { className: 'space-y-3' },
            !complaint.comments || complaint.comments.length === 0
              ? h('p', { className: 'text-xs text-slate-400 italic' }, 'No response posted yet. Use the response box below.')
              : complaint.comments
                  .filter((c) => !c.isInternalNote || currentRole === 'admin')
                  .map((c) =>
                    h(
                      'div',
                      {
                        key: c.id,
                        className: `p-3.5 text-xs space-y-1.5 rounded-2xl border ${
                          c.isInternalNote
                            ? 'bg-amber-50/80 border-amber-200/80 text-amber-900'
                            : c.role === 'Admin'
                            ? 'bg-indigo-50/60 border-indigo-100 text-slate-800'
                            : 'bg-slate-50 border-slate-200/80 text-slate-800'
                        }`,
                      },
                      h(
                        'div',
                        { className: 'flex items-center justify-between font-bold text-[11px]' },
                        h(
                          'span',
                          { className: 'flex items-center gap-1.5' },
                          `${c.role === 'Admin' ? '🏛️ Official Response' : '🎓 Student'} (${c.author})`,
                          c.isInternalNote &&
                            h('span', { className: 'bg-amber-200 text-amber-900 text-[9px] px-1.5 py-0.5 rounded-md font-bold' }, 'Internal Note')
                        ),
                        h(
                          'span',
                          { className: 'text-[10px] font-mono text-slate-400' },
                          new Date(c.timestamp).toLocaleString([], {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        )
                      ),
                      h('p', { className: 'whitespace-pre-wrap leading-relaxed font-medium' }, c.content)
                    )
                  )
          ),

          /* Add Response Form */
          h(
            'form',
            { onSubmit: handleAddComment, className: 'bg-white border border-slate-200/80 rounded-2xl p-4 space-y-3 shadow-2xs' },
            h(
              'div',
              { className: 'flex items-center justify-between' },
              h('span', { className: 'text-xs font-bold text-slate-800' }, currentRole === 'admin' ? 'Post Official Grievance Update' : 'Reply / Ask Follow-Up'),

              currentRole === 'admin' &&
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: handleGenerateAiResponse,
                    disabled: isGeneratingAiResponse,
                    className:
                      'flex items-center gap-1 text-[11px] font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 rounded-lg px-2.5 py-1 transition-colors cursor-pointer',
                  },
                  isGeneratingAiResponse ? h(Loader2, { className: 'w-3 h-3 animate-spin' }) : h(Sparkles, { className: 'w-3 h-3 text-indigo-600' }),
                  'Draft Response with AI'
                )
            ),

            h('textarea', {
              rows: 3,
              value: commentText,
              onChange: (e) => setCommentText(e.target.value),
              placeholder: currentRole === 'admin' ? 'Write official update for student...' : 'Type additional information or reply...',
              className: 'w-full text-xs p-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none font-medium text-slate-800 leading-relaxed',
            }),

            currentRole === 'admin' &&
              h(
                'div',
                { className: 'flex items-center gap-2 text-xs text-slate-600' },
                h('input', {
                  type: 'checkbox',
                  id: 'internalToggle',
                  checked: isInternal,
                  onChange: (e) => setIsInternal(e.target.checked),
                  className: 'accent-indigo-600 rounded cursor-pointer',
                }),
                h('label', { htmlFor: 'internalToggle', className: 'cursor-pointer font-medium text-[11px]' }, 'Internal Note (Visible only to Grievance Committee staff)')
              ),

            h(
              'div',
              { className: 'flex justify-end' },
              h(
                'button',
                {
                  type: 'submit',
                  disabled: isSubmittingComment || !commentText.trim(),
                  className:
                    'flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4 py-2 rounded-xl transition-colors cursor-pointer disabled:opacity-50 shadow-2xs',
                },
                h(Send, { className: 'w-3.5 h-3.5' }),
                'Post Message'
              )
            )
          )
        ),

        /* Student Feedback & Rating Section upon Resolution */
        complaint.status === 'Resolved' &&
          h(
            'div',
            { className: 'bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-4 space-y-3' },
            h('div', { className: 'flex items-center gap-2 text-emerald-800 font-bold text-xs' }, h(CheckCircle, { className: 'w-4 h-4 text-emerald-600' }), 'Grievance Resolution Feedback'),

            complaint.satisfactionRating
              ? h(
                  'div',
                  { className: 'text-xs text-slate-700 space-y-1' },
                  h(
                    'div',
                    { className: 'flex items-center gap-1 text-amber-500 font-bold' },
                    h('span', { className: 'text-[11px] font-bold text-slate-600' }, 'Rating:'),
                    [...Array(5)].map((_, idx) =>
                      h(Star, {
                        key: idx,
                        className: `w-4 h-4 ${idx < (complaint.satisfactionRating || 5) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`,
                      })
                    )
                  ),
                  complaint.feedbackComment && h('p', { className: 'italic text-slate-600 bg-white p-2.5 rounded-xl border border-emerald-200/60 font-medium text-[11px]' }, `"${complaint.feedbackComment}"`)
                )
              : currentRole === 'student'
              ? h(
                  'div',
                  { className: 'space-y-2 text-xs' },
                  h('p', { className: 'text-slate-700 font-semibold' }, 'How satisfied are you with the resolution of this issue?'),
                  h(
                    'div',
                    { className: 'flex items-center gap-1' },
                    [1, 2, 3, 4, 5].map((s) =>
                      h(
                        'button',
                        { key: s, type: 'button', onClick: () => setRating(s), className: 'p-1 cursor-pointer' },
                        h(Star, { className: `w-6 h-6 ${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}` })
                      )
                    )
                  ),
                  h('input', {
                    type: 'text',
                    value: feedbackText,
                    onChange: (e) => setFeedbackText(e.target.value),
                    placeholder: 'Add brief feedback comment...',
                    className: 'w-full text-xs p-2.5 rounded-xl border border-emerald-200 bg-white text-slate-800 font-medium outline-none',
                  }),
                  h(
                    'button',
                    { onClick: handleRatingSubmit, disabled: isSubmittingRating, className: 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 text-xs rounded-xl cursor-pointer shadow-2xs' },
                    'Submit Feedback'
                  )
                )
              : h('p', { className: 'text-xs text-slate-400 italic' }, 'Awaiting student satisfaction rating.')
          )
      )
    )
  );
};
