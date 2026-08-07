import React, { useState } from 'react';
import { StatusBadge } from './StatusBadge.js';
import { DEPARTMENTS } from '../data/mockData.js';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  Search,
  ShieldAlert,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

const h = React.createElement;
const COLORS = ['#6366f1', '#f59e0b', '#0284c7', '#10b981', '#f43f5e'];

export const AdminPortal = ({
  complaints = [],
  onSelectComplaint,
  activeTab,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedSeverity, setSelectedSeverity] = useState('All');

  // Stats calculation
  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === 'Submitted' || c.status === 'Under Review').length;
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;
  const critical = complaints.filter((c) => c.severity === 'Critical' && c.status !== 'Resolved').length;

  const filteredComplaints = complaints.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.studentName && c.studentName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesDept = selectedDept === 'All' || c.department === selectedDept;
    const matchesStatus = selectedStatus === 'All' || c.status === selectedStatus;
    const matchesSeverity = selectedSeverity === 'All' || c.severity === selectedSeverity;

    return matchesSearch && matchesDept && matchesStatus && matchesSeverity;
  });

  // Recharts Chart Data prep
  const departmentChartData = DEPARTMENTS.map((dept) => {
    const count = complaints.filter((c) => c.department === dept).length;
    const resolvedCount = complaints.filter((c) => c.department === dept && c.status === 'Resolved').length;
    return {
      name: dept.split(' ')[0],
      fullName: dept,
      Total: count,
      Resolved: resolvedCount,
    };
  });

  const statusPieData = [
    { name: 'Submitted', value: complaints.filter((c) => c.status === 'Submitted').length },
    { name: 'Under Review', value: complaints.filter((c) => c.status === 'Under Review').length },
    { name: 'In Progress', value: complaints.filter((c) => c.status === 'In Progress').length },
    { name: 'Resolved', value: complaints.filter((c) => c.status === 'Resolved').length },
  ].filter((item) => item.value > 0);

  return h(
    'div',
    { className: 'space-y-6 max-w-7xl mx-auto' },

    /* KPI Overview Bar */
    h(
      'div',
      { className: 'grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4' },
      h(
        'div',
        { className: 'bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs' },
        h('span', { className: 'text-[11px] font-bold text-slate-400 uppercase tracking-wider block' }, 'Total Complaints'),
        h('p', { className: 'text-3xl font-extrabold text-slate-800 mt-1' }, total),
        h('span', { className: 'text-xs font-semibold text-indigo-600 mt-1 block' }, '100% Tracked')
      ),

      h(
        'div',
        { className: 'bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs' },
        h('span', { className: 'text-[11px] font-bold text-amber-600 uppercase tracking-wider block' }, 'Pending Review'),
        h('p', { className: 'text-3xl font-extrabold text-amber-600 mt-1' }, pending),
        h('span', { className: 'text-xs font-medium text-amber-600/80 mt-1 block' }, 'Action Required')
      ),

      h(
        'div',
        { className: 'bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs' },
        h('span', { className: 'text-[11px] font-bold text-indigo-600 uppercase tracking-wider block' }, 'In Progress'),
        h('p', { className: 'text-3xl font-extrabold text-indigo-600 mt-1' }, inProgress),
        h('span', { className: 'text-xs font-medium text-indigo-600/80 mt-1 block' }, 'Investigating')
      ),

      h(
        'div',
        { className: 'bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs' },
        h('span', { className: 'text-[11px] font-bold text-emerald-600 uppercase tracking-wider block' }, 'Resolved Tickets'),
        h('p', { className: 'text-3xl font-extrabold text-emerald-600 mt-1' }, resolved),
        h('span', { className: 'text-xs font-medium text-emerald-600/80 mt-1 block' }, `${total > 0 ? Math.round((resolved / total) * 100) : 0}% SLA Met`)
      ),

      h(
        'div',
        { className: 'bg-rose-50/80 p-4 rounded-2xl border border-rose-200/80 col-span-2 sm:col-span-1 shadow-2xs' },
        h(
          'span',
          { className: 'text-[11px] font-bold text-rose-700 flex items-center gap-1 block uppercase tracking-wider' },
          h(ShieldAlert, { className: 'w-3.5 h-3.5 text-rose-600' }),
          'Critical Flags'
        ),
        h('p', { className: 'text-3xl font-extrabold text-rose-700 mt-1' }, critical),
        h('span', { className: 'text-xs font-medium text-rose-600/80 mt-1 block' }, 'Immediate Escalation')
      )
    ),

    activeTab === 'analytics'
      ? h(
          'div',
          { className: 'space-y-6' },
          h(
            'div',
            { className: 'bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4' },
            h(
              'div',
              { className: 'flex items-center justify-between' },
              h(
                'div',
                null,
                h('h2', { className: 'text-lg font-bold text-slate-800 flex items-center gap-2' }, h(TrendingUp, { className: 'w-5 h-5 text-indigo-600' }), 'Grievances & Complaints by Department'),
                h('p', { className: 'text-xs text-slate-500' }, 'Distribution of reported issues across college wings')
              )
            ),

            h(
              'div',
              { className: 'h-72 w-full pt-4' },
              h(
                ResponsiveContainer,
                { width: '100%', height: '100%' },
                h(
                  BarChart,
                  { data: departmentChartData },
                  h(XAxis, { dataKey: 'name', stroke: '#64748b', fontSize: 12 }),
                  h(YAxis, { stroke: '#64748b', fontSize: 12 }),
                  h(Tooltip, { contentStyle: { backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', color: '#0f172a', fontSize: '12px' } }),
                  h(Bar, { dataKey: 'Total', fill: '#6366f1', radius: [6, 6, 0, 0] }),
                  h(Bar, { dataKey: 'Resolved', fill: '#10b981', radius: [6, 6, 0, 0] })
                )
              )
            )
          ),

          h(
            'div',
            { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
            h(
              'div',
              { className: 'bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4' },
              h('h2', { className: 'text-sm font-bold text-slate-800 uppercase tracking-wider' }, 'Ticket Status Breakdown'),
              h(
                'div',
                { className: 'h-60 w-full' },
                h(
                  ResponsiveContainer,
                  { width: '100%', height: '100%' },
                  h(
                    PieChart,
                    null,
                    h(
                      Pie,
                      { data: statusPieData, dataKey: 'value', nameKey: 'name', cx: '50%', cy: '50%', outerRadius: 80, label: true },
                      statusPieData.map((_, index) => h(Cell, { key: `cell-${index}`, fill: COLORS[index % COLORS.length] }))
                    ),
                    h(Tooltip, null),
                    h(Legend, { wrapperStyle: { fontSize: '12px', color: '#475569' } })
                  )
                )
              )
            ),

            h(
              'div',
              { className: 'bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-4' },
              h('h2', { className: 'text-sm font-bold text-slate-800 uppercase tracking-wider' }, 'Service Level Agreement (SLA) Matrix'),
              h(
                'div',
                { className: 'space-y-3 text-xs' },
                h(
                  'div',
                  { className: 'p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between' },
                  h('span', { className: 'font-semibold text-slate-700' }, 'Critical Priority SLA Target'),
                  h('span', { className: 'font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200/80' }, '12 Hours')
                ),
                h(
                  'div',
                  { className: 'p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between' },
                  h('span', { className: 'font-semibold text-slate-700' }, 'High Priority SLA Target'),
                  h('span', { className: 'font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-md border border-orange-200/80' }, '24 Hours')
                ),
                h(
                  'div',
                  { className: 'p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between' },
                  h('span', { className: 'font-semibold text-slate-700' }, 'Medium Priority SLA Target'),
                  h('span', { className: 'font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200/80' }, '48 Hours')
                ),
                h(
                  'div',
                  { className: 'p-3 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between' },
                  h('span', { className: 'font-semibold text-slate-700' }, 'Low Priority SLA Target'),
                  h('span', { className: 'font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200' }, '72 Hours')
                )
              )
            )
          )
        )
      : h(
          'div',
          { className: 'bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-4 p-5' },
          /* Controls Bar */
          h(
            'div',
            { className: 'flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-200/60' },
            h(
              'div',
              { className: 'relative flex-1 max-w-md' },
              h(Search, { className: 'w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2' }),
              h('input', {
                type: 'text',
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value),
                placeholder: 'Search ticket ID, student, dept...',
                className: 'w-full text-xs pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none font-medium',
              })
            ),

            h(
              'div',
              { className: 'flex flex-wrap items-center gap-2 text-xs' },
              h(
                'select',
                {
                  value: selectedDept,
                  onChange: (e) => setSelectedDept(e.target.value),
                  className: 'px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 text-xs outline-none',
                },
                h('option', { value: 'All' }, 'All Departments'),
                DEPARTMENTS.map((d) => h('option', { key: d, value: d }, d))
              ),

              h(
                'select',
                {
                  value: selectedStatus,
                  onChange: (e) => setSelectedStatus(e.target.value),
                  className: 'px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 text-xs outline-none',
                },
                h('option', { value: 'All' }, 'All Statuses'),
                h('option', { value: 'Submitted' }, 'Submitted'),
                h('option', { value: 'Under Review' }, 'Under Review'),
                h('option', { value: 'In Progress' }, 'In Progress'),
                h('option', { value: 'Resolved' }, 'Resolved'),
                h('option', { value: 'Rejected' }, 'Rejected')
              ),

              h(
                'select',
                {
                  value: selectedSeverity,
                  onChange: (e) => setSelectedSeverity(e.target.value),
                  className: 'px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 text-xs outline-none',
                },
                h('option', { value: 'All' }, 'All Severities'),
                h('option', { value: 'Low' }, 'Low'),
                h('option', { value: 'Medium' }, 'Medium'),
                h('option', { value: 'High' }, 'High'),
                h('option', { value: 'Critical' }, 'Critical')
              )
            )
          ),

          /* Table */
          h(
            'div',
            { className: 'overflow-x-auto' },
            h(
              'table',
              { className: 'w-full text-left text-xs' },
              h(
                'thead',
                { className: 'bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200/60 text-[10px]' },
                h(
                  'tr',
                  null,
                  h('th', { className: 'py-3.5 px-4' }, 'Ticket ID'),
                  h('th', { className: 'py-3.5 px-4' }, 'Complaint Title'),
                  h('th', { className: 'py-3.5 px-4' }, 'Category / Dept'),
                  h('th', { className: 'py-3.5 px-4' }, 'Severity'),
                  h('th', { className: 'py-3.5 px-4' }, 'Status'),
                  h('th', { className: 'py-3.5 px-4' }, 'Student'),
                  h('th', { className: 'py-3.5 px-4' }, 'Action')
                )
              ),
              h(
                'tbody',
                { className: 'divide-y divide-slate-100 font-medium text-slate-700' },
                filteredComplaints.length === 0
                  ? h(
                      'tr',
                      null,
                      h('td', { colSpan: 7, className: 'py-8 text-center text-slate-400 italic' }, 'No complaints match the filter criteria.')
                    )
                  : filteredComplaints.map((c) =>
                      h(
                        'tr',
                        {
                          key: c.id,
                          onClick: () => onSelectComplaint(c),
                          className: 'hover:bg-slate-50/80 transition-colors cursor-pointer group',
                        },
                        h('td', { className: 'py-3.5 px-4 font-mono font-bold text-indigo-700' }, c.ticketId),
                        h('td', { className: 'py-3.5 px-4 max-w-xs truncate font-bold text-slate-900 group-hover:text-indigo-600' }, c.title),
                        h(
                          'td',
                          { className: 'py-3.5 px-4' },
                          h('span', { className: 'font-semibold text-slate-800 block text-xs' }, c.category),
                          h('span', { className: 'text-[11px] text-slate-400 truncate block' }, c.department)
                        ),
                        h('td', { className: 'py-3.5 px-4' }, h(StatusBadge, { severity: c.severity, size: 'sm' })),
                        h('td', { className: 'py-3.5 px-4' }, h(StatusBadge, { status: c.status, size: 'sm' })),
                        h(
                          'td',
                          { className: 'py-3.5 px-4 text-xs' },
                          c.isAnonymous
                            ? h('span', { className: 'text-indigo-700 font-bold text-[10px] bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100' }, 'Anonymous')
                            : c.studentName
                        ),
                        h('td', { className: 'py-3.5 px-4 text-indigo-600 font-bold group-hover:translate-x-1 transition-transform' }, h(ChevronRight, { className: 'w-4 h-4' }))
                      )
                    )
              )
            )
          )
        )
  );
};
