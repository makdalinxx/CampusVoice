import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar.js';
import { LandingPage } from './components/LandingPage.js';
import { StudentPortal } from './components/StudentPortal.js';
import { AdminPortal } from './components/AdminPortal.js';
import { AuthPortal } from './components/AuthPortal.js';
import { FaqSection } from './components/FaqSection.js';
import { NewComplaintModal } from './components/NewComplaintModal.js';
import { ComplaintDetailDrawer } from './components/ComplaintDetailDrawer.js';
import { MOCK_COMPLAINTS } from './data/mockData.js';
import { ArrowLeft } from 'lucide-react';

const h = React.createElement;

export function App() {
  const [currentUser, setCurrentUser] = useState(null); // Unauthenticated by default
  const [currentRole, setCurrentRole] = useState('student');
  const [activeTab, setActiveTab] = useState('complaints'); // 'complaints' | 'faqs' | 'admin_dashboard' | 'analytics'

  // Unauthenticated view state: 'landing' | 'auth' | 'public_faqs'
  const [publicView, setPublicView] = useState('landing');
  const [authTargetRole, setAuthTargetRole] = useState('student'); // 'student' | 'admin'
  const [authTargetMode, setAuthTargetMode] = useState('login'); // 'login' | 'signup'

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals & Drawers
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const fetchComplaints = async () => {
    try {
      const res = await fetch('/api/complaints');
      const data = await res.json();
      if (data.success) {
        setComplaints(data.complaints);
      } else {
        setComplaints(MOCK_COMPLAINTS);
      }
    } catch (err) {
      console.warn('API fetch failed, fallback to mock state', err);
      setComplaints(MOCK_COMPLAINTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleNavigateAuth = (role = 'student', mode = 'login') => {
    setAuthTargetRole(role);
    setAuthTargetMode(mode);
    setPublicView('auth');
  };

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentRole(user.role);
    setActiveTab(user.role === 'student' ? 'complaints' : 'admin_dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentRole('student');
    setActiveTab('complaints');
    setPublicView('landing');
  };

  const handleSelectComplaint = (complaint) => {
    setSelectedComplaint(complaint);
  };

  return h(
    'div',
    { className: 'min-h-screen bg-slate-100/70 text-slate-900 font-sans antialiased flex flex-col' },

    currentUser &&
      h(Navbar, {
        currentUser,
        currentRole,
        activeTab,
        onTabChange: setActiveTab,
        onOpenNewComplaintModal: () => setIsNewModalOpen(true),
        onLogout: handleLogout,
      }),

    h(
      'main',
      { className: 'flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6' },

      !currentUser
        ? publicView === 'landing'
          ? h(LandingPage, {
              onNavigateAuth: handleNavigateAuth,
              onOpenFaqs: () => setPublicView('public_faqs'),
            })
          : publicView === 'public_faqs'
          ? h(
              'div',
              { className: 'space-y-4' },
              h(
                'button',
                {
                  onClick: () => setPublicView('landing'),
                  className: 'inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs transition-all cursor-pointer',
                },
                h(ArrowLeft, { className: 'w-4 h-4' }),
                'Back to Portal Overview'
              ),
              h(FaqSection, null)
            )
          : h(AuthPortal, {
              onLogin: handleLogin,
              initialRole: authTargetRole,
              initialMode: authTargetMode,
              onBackToLanding: () => setPublicView('landing'),
            })
        : loading
        ? h(
            'div',
            { className: 'flex flex-col items-center justify-center min-h-[60vh] space-y-3' },
            h('div', { className: 'w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin' }),
            h('span', { className: 'text-xs font-semibold text-slate-500' }, 'Loading CampusVoice Records...')
          )
        : currentRole === 'student'
        ? activeTab === 'faqs'
          ? h(FaqSection, null)
          : h(StudentPortal, {
              complaints,
              onSelectComplaint: handleSelectComplaint,
              onOpenNewModal: () => setIsNewModalOpen(true),
            })
        : h(AdminPortal, {
            complaints,
            onSelectComplaint: handleSelectComplaint,
            activeTab,
          })
    ),

    h(
      'footer',
      { className: 'bg-white border-t border-slate-200/80 py-4 text-center text-xs text-slate-400 mt-auto' },
      h('p', null, 'CampusVoice • College Grievance Redressal Portal • University Ethics & Student Care Cell')
    ),

    /* Modals & Drawers */
    h(NewComplaintModal, {
      isOpen: isNewModalOpen,
      onClose: () => setIsNewModalOpen(false),
      onSubmitSuccess: fetchComplaints,
      currentUser,
    }),

    selectedComplaint &&
      h(ComplaintDetailDrawer, {
        complaint: selectedComplaint,
        currentRole,
        onClose: () => setSelectedComplaint(null),
        onRefresh: async () => {
          await fetchComplaints();
          const updatedRes = await fetch(`/api/complaints/${selectedComplaint.id}`);
          const data = await updatedRes.json();
          if (data.success && data.complaint) {
            setSelectedComplaint(data.complaint);
          }
        },
      })
  );
}

export default App;
