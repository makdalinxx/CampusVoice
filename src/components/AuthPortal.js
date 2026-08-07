import React, { useState, useEffect } from 'react';
import { Logo } from './Logo.js';
import { ShieldCheck, GraduationCap, UserCheck, ArrowRight, CheckCircle2, Lock, AlertCircle, KeyRound, Home, UserPlus, LogIn, ArrowLeft } from 'lucide-react';


const h = React.createElement;

export const AuthPortal = ({ onLogin, initialRole = 'student', initialMode = 'login', onBackToLanding }) => {
  const [selectedRole, setSelectedRole] = useState(initialRole); // 'student' | 'admin'
  const [authMode, setAuthMode] = useState(initialMode); // 'login' | 'signup'

  useEffect(() => {
    setSelectedRole(initialRole);
    setAuthMode(initialMode);
  }, [initialRole, initialMode]);

  // Input States (Default empty to hide preset credentials)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [studentRollNo, setStudentRollNo] = useState('');
  const [adminSecurityCode, setAdminSecurityCode] = useState('');

  // UI state
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRoleSwitch = (role) => {
    setSelectedRole(role);
    setErrorMsg('');
  };

  const handleModeSwitch = (mode) => {
    setAuthMode(mode);
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/signup';
      const payload = {
        role: selectedRole,
        email: email.trim(),
        password,
        ...(authMode === 'signup' && { name: name.trim() }),
        ...(selectedRole === 'student' && { studentRollNo: studentRollNo.trim() }),
        ...(selectedRole === 'admin' && authMode === 'signup' && { adminSecurityCode: adminSecurityCode.trim() }),
      };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success && data.user) {
        onLogin(data.user);
      } else {
        setErrorMsg(data.message || 'Authentication failed. Please verify your credentials.');
      }
    } catch (err) {
      console.error('Auth error:', err);
      setErrorMsg('Network error. Unable to process login/signup request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return h(
    'div',
    { className: 'min-h-[85vh] flex items-center justify-center p-4 sm:p-6' },
    h(
      'div',
      { className: 'w-full max-w-md space-y-6' },

      /* Brand Header */
      h(
        'div',
        { className: 'text-center space-y-2' },
        onBackToLanding &&
           onBackToLanding &&
          h(
            'button',
            {
              onClick: onBackToLanding,
              className: 'inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100/80 px-4 py-2 rounded-full border border-indigo-200/80 shadow-2xs mb-3 transition-all cursor-pointer active:scale-95',
            },
            h(Home, { className: 'w-3.5 h-3.5 text-indigo-600' }),
            '← Back to Home Landing Page'
          ),
        h(Logo, { size: 'lg', className: 'justify-center' }),
        h('h1', { className: 'text-2xl font-black text-slate-900 tracking-tight' }, 'CampusVoice Portal'),
        h(
          'p',
          { className: 'text-xs text-slate-500 max-w-sm mx-auto leading-relaxed font-medium' },
          'Official College Grievance & Complaint Redressal Management System. Choose your role to log in or register.'
        )
      ),

      /* Role & Form Card */
      h(
        'div',
        { className: 'bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/80 shadow-xl space-y-5' },

        /* 1. Role Selector Pills (Student OR Admin - Choose exactly one) */
        h(
          'div',
          { className: 'space-y-1.5' },
          h('label', { className: 'text-[11px] font-bold uppercase tracking-wider text-slate-400 block text-center' }, 'Select Account Role'),
          h(
            'div',
            { className: 'grid grid-cols-2 gap-2 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/60' },
            h(
              'button',
              {
                type: 'button',
                onClick: () => handleRoleSwitch('student'),
                className: `flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  selectedRole === 'student' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`,
              },
              h(GraduationCap, { className: 'w-4 h-4' }),
              'Student'
            ),

            h(
              'button',
              {
                type: 'button',
                onClick: () => handleRoleSwitch('admin'),
                className: `flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  selectedRole === 'admin' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`,
              },
              h(UserCheck, { className: 'w-4 h-4' }),
              'Grievance Admin'
            )
          )
        ),

        /* 2. Login vs Signup Toggle Tabs */
        h(
          'div',
          { className: 'flex border-b border-slate-200 text-xs font-bold' },
          h(
            'button',
            {
              type: 'button',
              onClick: () => handleModeSwitch('login'),
              className: `flex-1 py-2 text-center border-b-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                authMode === 'login' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
              }`,
            },
            h(LogIn, { className: 'w-3.5 h-3.5' }),
            'Sign In'
          ),
          h(
            'button',
            {
              type: 'button',
              onClick: () => handleModeSwitch('signup'),
              className: `flex-1 py-2 text-center border-b-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                authMode === 'signup' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
              }`,
            },
            h(UserPlus, { className: 'w-3.5 h-3.5' }),
            'Register'
          )
        ),

        /* Error Alert Banner */
        errorMsg &&
          h(
            'div',
            { className: 'p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-medium flex items-start gap-2.5' },
            h(AlertCircle, { className: 'w-4 h-4 text-rose-600 shrink-0 mt-0.5' }),
            h('span', { className: 'leading-tight' }, errorMsg)
          ),

        /* Form */
        h(
          'form',
          { onSubmit: handleSubmit, className: 'space-y-3 text-xs font-medium' },

          /* Name Field (Signup Mode only) */
          authMode === 'signup' &&
            h(
              'div',
              { className: 'space-y-1' },
              h('label', { className: 'font-bold text-slate-700 block' }, selectedRole === 'student' ? 'Student Full Name' : 'Officer Full Name'),
              h('input', {
                type: 'text',
                required: true,
                placeholder: selectedRole === 'student' ? 'e.g. Ananya Sharma' : 'e.g. Dr. R.K. Varma',
                value: name,
                onChange: (e) => setName(e.target.value),
                className: 'w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none text-slate-800 font-semibold',
              })
            ),

          /* Student Roll Number (Student + Signup) */
          selectedRole === 'student' &&
            authMode === 'signup' &&
            h(
              'div',
              { className: 'space-y-1' },
              h('label', { className: 'font-bold text-slate-700 block' }, 'Roll Number / Student ID'),
              h('input', {
                type: 'text',
                required: true,
                placeholder: 'e.g. 2026-CS-104',
                value: studentRollNo,
                onChange: (e) => setStudentRollNo(e.target.value),
                className: 'w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none text-slate-800 font-mono font-bold',
              })
            ),

          /* Email Field */
          h(
            'div',
            { className: 'space-y-1' },
            h('label', { className: 'font-bold text-slate-700 block' }, selectedRole === 'student' ? 'Institutional Email' : 'Official Officer Email'),
            h('input', {
              type: 'email',
              required: true,
              placeholder: selectedRole === 'student' ? 'student@college.edu' : 'admin@campusvoice.edu',
              value: email,
              onChange: (e) => setEmail(e.target.value),
              className: 'w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none text-slate-800 font-semibold',
            })
          ),

          /* Password Field */
          h(
            'div',
            { className: 'space-y-1' },
            h('label', { className: 'font-bold text-slate-700 block' }, 'Password'),
            h('input', {
              type: 'password',
              required: true,
              placeholder: '••••••••••••',
              value: password,
              onChange: (e) => setPassword(e.target.value),
              className: 'w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none text-slate-800 font-semibold',
            })
          ),

          /* Admin Security Code (Admin Signup Mode) */
          selectedRole === 'admin' &&
            authMode === 'signup' &&
            h(
              'div',
              { className: 'space-y-1' },
              h('label', { className: 'font-bold text-slate-700 block flex items-center justify-between' }, [
                'Admin Security Code',
                h('span', { className: 'text-[10px] text-indigo-600 font-normal' }, 'Code required for new admins'),
              ]),
              h('input', {
                type: 'password',
                required: true,
                placeholder: 'Enter Security Authorization Code',
                value: adminSecurityCode,
                onChange: (e) => setAdminSecurityCode(e.target.value),
                className: 'w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-500 outline-none text-slate-800 font-mono font-bold',
              })
            ),

          /* Notice for Admin Login */
          selectedRole === 'admin' &&
            authMode === 'login' &&
            h(
              'div',
              { className: 'p-2.5 bg-indigo-50/70 border border-indigo-100 rounded-xl text-indigo-900 text-[11px] flex items-center gap-2' },
              h(Lock, { className: 'w-3.5 h-3.5 text-indigo-600 shrink-0' }),
              'Admin access requires verified officer credentials.'
            ),

          /* Submit Button */
          h(
            'button',
            {
              type: 'submit',
              disabled: isSubmitting,
              className:
                'w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98 mt-2 disabled:opacity-50',
            },
            isSubmitting
              ? 'Verifying...'
              : authMode === 'login'
              ? `Log In as ${selectedRole === 'student' ? 'Student' : 'Admin'}`
              : `Create ${selectedRole === 'student' ? 'Student' : 'Admin'} Account`,
            h(ArrowRight, { className: 'w-4 h-4' })
          )
        )
      ),

      /* Trust Footer */
      h(
        'div',
        { className: 'grid grid-cols-3 gap-2 text-center text-[10px] text-slate-500 font-semibold pt-1' },
        h(
          'div',
          { className: 'flex flex-col items-center gap-1' },
          h(ShieldCheck, { className: 'w-4 h-4 text-emerald-600' }),
          'Secure Authentication'
        ),
        h(
          'div',
          { className: 'flex flex-col items-center gap-1' },
          h(CheckCircle2, { className: 'w-4 h-4 text-indigo-600' }),
          'Strict Role Security'
        ),
        h(
          'div',
          { className: 'flex flex-col items-center gap-1' },
          h(CheckCircle2, { className: 'w-4 h-4 text-sky-600' }),
          'Official Portal'
        )
      )
    )
  );
};
