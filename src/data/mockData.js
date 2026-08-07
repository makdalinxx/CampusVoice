export const CATEGORIES = [
  'Academics & Examination',
  'Hostel & Housing',
  'Mess & Canteen Hygiene',
  'Campus Infrastructure',
  'Harassment & Ragging',
  'Library & E-Resources',
  'Transport & Parking',
  'Finance & Fees',
  'IT & WiFi Services',
];

export const DEPARTMENTS = [
  'Academic Cell & Examination Wing',
  'Hostel Management & Warden Office',
  'Estate Maintenance & Campus Facilities',
  'Anti-Ragging & Disciplinary Committee',
  'Central Library Administration',
  'Campus IT & Network Infrastructure',
  'College Transport Cell',
  'Accounts & Student Fee Counter',
  'Health & Hygiene Committee',
];

export const MOCK_COMPLAINTS = [
  {
    id: 'c-101',
    ticketId: 'CCS-2026-101',
    title: 'Severe Water Leakage and Mold in Hostel Block B Room 304',
    description:
      'The bathroom attached to Room 304 has a severe pipe burst causing continuous water leakage into the living area. Damp walls are producing mold and electric sockets nearby pose a major shock hazard. Reported to ground staff 3 days ago with no response.',
    category: 'Hostel & Housing',
    department: 'Hostel Management & Warden Office',
    severity: 'High',
    status: 'In Progress',
    isAnonymous: false,
    studentName: 'Aarav Sharma',
    studentRollNo: 'CS2023-089',
    studentEmail: 'aarav.sharma@college.edu',
    location: 'Hostel Block B, Room 304',
    createdAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    slaDeadline: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
    assignedTo: 'Plumbing Lead - Ramesh Kumar',
    aiSuggestedTags: ['Water Leakage', 'Electrical Hazard', 'Hostel Block B'],
    attachments: [
      {
        name: 'bathroom_leak_photo1.jpg',
        url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=60',
        size: '2.4 MB',
      },
    ],
    statusHistory: [
      {
        status: 'Submitted',
        updatedBy: 'Aarav Sharma',
        timestamp: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
        note: 'Complaint registered via portal.',
      },
      {
        status: 'Under Review',
        updatedBy: 'Chief Warden Office',
        timestamp: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
        note: 'Assigned to Estate Maintenance Wing.',
      },
      {
        status: 'In Progress',
        updatedBy: 'Ramesh Kumar (Plumbing)',
        timestamp: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
        note: 'Inspected site. Main valve shutdown scheduled for replacement.',
      },
    ],
    comments: [
      {
        id: 'cm-1',
        author: 'Chief Warden Office',
        role: 'Admin',
        content:
          'We have escalated this to the emergency plumbing unit. Repair crew will arrive today between 2 PM and 4 PM.',
        timestamp: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
      },
      {
        id: 'cm-2',
        author: 'Aarav Sharma',
        role: 'Student',
        content:
          'Thank you for the quick update. Please ensure the electric socket is inspected as well.',
        timestamp: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 'c-102',
    ticketId: 'CCS-2026-102',
    title: 'Discrepancy in Mid-Semester Internal Marks for Data Structures (CS301)',
    description:
      'My evaluated answer script shows 38/50 total score, but on the student ERP portal my marks are published as 28/50. I submitted a manual application to the department clerk on Aug 2nd, but no correction has been reflected yet.',
    category: 'Academics & Examination',
    department: 'Academic Cell & Examination Wing',
    severity: 'Medium',
    status: 'Under Review',
    isAnonymous: false,
    studentName: 'Priya Patel',
    studentRollNo: 'CS2023-142',
    studentEmail: 'priya.patel@college.edu',
    location: 'Computer Science Department',
    createdAt: new Date(Date.now() - 20 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
    slaDeadline: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
    assignedTo: 'Prof. S. N. Roy (Exam Controller)',
    aiSuggestedTags: ['Internal Marks', 'ERP Discrepancy', 'CS301'],
    attachments: [
      {
        name: 'evaluated_answer_sheet.pdf',
        url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&auto=format&fit=crop&q=60',
        size: '1.1 MB',
      },
    ],
    statusHistory: [
      {
        status: 'Submitted',
        updatedBy: 'Priya Patel',
        timestamp: new Date(Date.now() - 20 * 3600 * 1000).toISOString(),
        note: 'Submitted with physical answer sheet scan.',
      },
      {
        status: 'Under Review',
        updatedBy: 'Exam Cell Admin',
        timestamp: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
        note: 'Forwarded to CS301 Subject In-charge for verification.',
      },
    ],
    comments: [
      {
        id: 'cm-3',
        author: 'Exam Cell Admin',
        role: 'Admin',
        content:
          'Verification request sent to Prof. S. N. Roy. The mark entry log is being checked.',
        timestamp: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 'c-103',
    ticketId: 'CCS-2026-103',
    title: 'Unsanitary Food Preparation and Spoiled Dairy at Mess Hall 2',
    description:
      'Multiple students experienced stomach infections after eating breakfast at Mess Hall 2 yesterday morning. Paneer served in dinner contained foul odor and expired milk cartons were seen in the kitchen storage area.',
    category: 'Mess & Canteen Hygiene',
    department: 'Health & Hygiene Committee',
    severity: 'Critical',
    status: 'In Progress',
    isAnonymous: true,
    location: 'Mess Hall 2 (Central Campus)',
    createdAt: new Date(Date.now() - 10 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    slaDeadline: new Date(Date.now() + 12 * 3600 * 1000).toISOString(),
    assignedTo: 'Dr. Meenakshi Sundaram (Food Inspector)',
    aiSuggestedTags: ['Food Poisoning', 'Mess Hygiene', 'Critical Health Risk'],
    statusHistory: [
      {
        status: 'Submitted',
        updatedBy: 'Anonymous Student',
        timestamp: new Date(Date.now() - 10 * 3600 * 1000).toISOString(),
      },
      {
        status: 'Under Review',
        updatedBy: 'Grievance Officer',
        timestamp: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
        note: 'Flagged as Critical Health Risk.',
      },
      {
        status: 'In Progress',
        updatedBy: 'Food Hygiene Inspector',
        timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
        note: 'Surprise kitchen audit ordered. Food samples sent for lab test.',
      },
    ],
    comments: [
      {
        id: 'cm-4',
        author: 'Health & Hygiene Officer',
        role: 'Admin',
        content:
          'Immediate inspection team dispatched to Mess Hall 2. Vendor has been issued a formal show-cause notice and current inventory is impounded.',
        timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 'c-104',
    ticketId: 'CCS-2026-104',
    title: 'Campus WiFi Outage in Central Library Reading Rooms',
    description:
      'The "College_Student_HighSpeed" WiFi APs in 2nd and 3rd Floor Reading Rooms disconnect every 5 minutes. Speeds are less than 0.2 Mbps, making research database access impossible during exam prep.',
    category: 'IT & WiFi Services',
    department: 'Campus IT & Network Infrastructure',
    severity: 'Medium',
    status: 'Resolved',
    isAnonymous: false,
    studentName: 'Rohan Verma',
    studentRollNo: 'EC2022-011',
    studentEmail: 'rohan.verma@college.edu',
    location: 'Central Library Floor 2 & 3',
    createdAt: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
    slaDeadline: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    assignedTo: 'IT Network Team',
    resolutionSummary:
      'Replaced blown PoE switch on Floor 2 server rack and reconfigured load balancing on wireless access points. Bandwidth upgraded to 50Mbps per node.',
    satisfactionRating: 5,
    feedbackComment: 'WiFi is running super fast now! Thanks for resolving it quickly.',
    aiSuggestedTags: ['WiFi Outage', 'Library AP', 'Network Hardware'],
    statusHistory: [
      {
        status: 'Submitted',
        updatedBy: 'Rohan Verma',
        timestamp: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
      },
      {
        status: 'In Progress',
        updatedBy: 'IT Support',
        timestamp: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
      },
      {
        status: 'Resolved',
        updatedBy: 'Network Admin',
        timestamp: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
        note: 'Switch replaced and tested.',
      },
    ],
    comments: [
      {
        id: 'cm-5',
        author: 'IT Lead',
        role: 'Admin',
        content:
          'Issue resolved. Network switch replacement completed and tested across all access points.',
        timestamp: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    id: 'c-105',
    ticketId: 'CCS-2026-105',
    title: 'Overcrowding and Late Arrival of College Bus Route #4',
    description:
      'Bus Route #4 (South City Stop) consistently arrives 30 minutes late and carries over 85 students in a 50-seater vehicle. Standing on footboard causes severe safety concerns.',
    category: 'Transport & Parking',
    department: 'College Transport Cell',
    severity: 'High',
    status: 'Submitted',
    isAnonymous: false,
    studentName: 'Sanya Malhotra',
    studentRollNo: 'ME2024-055',
    studentEmail: 'sanya.m@college.edu',
    location: 'South City Route #4 Bus Stop',
    createdAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    slaDeadline: new Date(Date.now() + 36 * 3600 * 1000).toISOString(),
    aiSuggestedTags: ['Bus Safety', 'Overcrowding', 'Route 4'],
    statusHistory: [
      {
        status: 'Submitted',
        updatedBy: 'Sanya Malhotra',
        timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
      },
    ],
    comments: [],
  },
];

export const MOCK_FAQS = [
  {
    id: 'faq-1',
    category: 'Harassment & Safety',
    question: 'What immediate steps can I take if I face ragging or harassment?',
    answer:
      'Our college operates a strict Zero Tolerance Anti-Ragging Policy. You can file an anonymous complaint on this portal, call the 24/7 Anti-Ragging Helpline, or approach the Women Cell Coordinator directly. All reports are confidential and handled within 12 hours.',
    helplinePhone: '+1-800-180-5522',
  },
  {
    id: 'faq-2',
    category: 'Academics',
    question: 'How do I request a re-evaluation of my semester exam marks?',
    answer:
      'Submit a complaint under "Academics & Examination" category along with a scanned copy of your answer sheet and receipt of re-evaluation fee within 10 days of results announcement.',
  },
  {
    id: 'faq-3',
    category: 'Hostel & Amenities',
    question: 'What is the standard SLA for hostel maintenance repairs?',
    answer:
      'Emergency maintenance (plumbing leaks, power outage) is addressed within 12-24 hours. General carpentry and appliance repairs are resolved within 48-72 hours.',
  },
  {
    id: 'faq-4',
    category: 'Privacy & Anonymous Filing',
    question: 'Is my identity truly protected when submitting an anonymous report?',
    answer:
      'Yes. When "File Anonymously" is selected, the portal strips all student metadata (name, roll number, email) from the ticket record before saving it to the database. Only ticket details are visible to department heads.',
  },
];
