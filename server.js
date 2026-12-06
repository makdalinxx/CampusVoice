import 'dotenv/config';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { MOCK_COMPLAINTS, MOCK_FAQS, DEPARTMENTS } from './src/data/mockData.js';

const app = express();

const PORT = process.env.PORT || 3000;

const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_SECURITY_CODE = process.env.ADMIN_SECURITY_CODE;

app.use(express.json({ limit: '10mb' }));

// In-memory database store initialized with mock data
let complaintsStore = [...MOCK_COMPLAINTS];
let faqsStore = [...MOCK_FAQS];

// Seeded users store (Admin details pre-configured)
let usersStore = [
  ...(ADMIN_EMAIL && ADMIN_PASSWORD
    ? [{
        id: "u-admin-001",
        name: "CampusVoice Admin",
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: "admin",
        department: "Administration",
      }]
    : []),

  {
    id: 'u-student-1',
    name: 'Ananya Sharma',
    email: 'ananya.sharma@college.edu',
    password: 'Student2026!',
    role: 'student',
    studentRollNo: '2026-CS-104',
  },
];

// Helper to get Gemini Client safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// POST /api/auth/login - Authenticate Student or Admin
app.post('/api/auth/login', (req, res) => {
  const { role, email, password } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ success: false, message: 'Email, password, and role selection are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();

  if (role === 'admin') {
    // Admin strict verification
    const adminUser = usersStore.find((u) => u.role === 'admin' && u.email.toLowerCase() === cleanEmail);

    if (!adminUser || adminUser.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Admin credentials. Access to the Admin portal is strictly restricted to authorized grievance officers.',
      });
    }

    return res.json({
      success: true,
      user: {
        id: adminUser.id,
        name: adminUser.name,
        email: adminUser.email,
        role: 'admin',
        department: adminUser.department,
      },
    });
  } else {
    // Student authentication
    let studentUser = usersStore.find((u) => u.role === 'student' && u.email.toLowerCase() === cleanEmail);

    if (studentUser) {
      if (studentUser.password !== password) {
        return res.status(401).json({ success: false, message: 'Incorrect password for student account.' });
      }
    } else {
      // Allow student login with default password if account exists or dynamically register
      studentUser = {
        id: `u-student-${Date.now()}`,
        name: email.split('@')[0].replace('.', ' '),
        email: cleanEmail,
        password: password,
        role: 'student',
        studentRollNo: `2026-ST-${Math.floor(100 + Math.random() * 900)}`,
      };
      usersStore.push(studentUser);
    }

    return res.json({
      success: true,
      user: {
        id: studentUser.id,
        name: studentUser.name,
        email: studentUser.email,
        role: 'student',
        studentRollNo: studentUser.studentRollNo,
      },
    });
  }
});

// POST /api/auth/signup - Register new account
app.post('/api/auth/signup', (req, res) => {
  const { role, name, email, password, studentRollNo, adminSecurityCode } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ success: false, message: 'Full name, email, password, and role are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const existingUser = usersStore.find((u) => u.email.toLowerCase() === cleanEmail);

  if (existingUser) {
    return res.status(400).json({ success: false, message: 'An account with this email already exists. Please log in.' });
  }

  if (role === 'admin') {
    // Admin signup requires security code verification
      if (
        !ADMIN_SECURITY_CODE ||
        !adminSecurityCode ||
        adminSecurityCode.trim() !== ADMIN_SECURITY_CODE
      ) {
        return res.status(403).json({
          success: false,
          message: 'Invalid Admin Security Code. Official admin accounts require an authorized Security Authorization Code.',
        });
      }
    

    const newAdmin = {
      id: `u-admin-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      password,
      role: 'admin',
      department: 'Grievance Committee Cell',
    };
    usersStore.push(newAdmin);

    return res.status(201).json({
      success: true,
      user: {
        id: newAdmin.id,
        name: newAdmin.name,
        email: newAdmin.email,
        role: 'admin',
        department: newAdmin.department,
      },
    });
  } else {
    const newStudent = {
      id: `u-student-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      password,
      role: 'student',
      studentRollNo: studentRollNo ? studentRollNo.trim() : `2026-CS-${Math.floor(100 + Math.random() * 900)}`,
    };
    usersStore.push(newStudent);

    return res.status(201).json({
      success: true,
      user: {
        id: newStudent.id,
        name: newStudent.name,
        email: newStudent.email,
        role: 'student',
        studentRollNo: newStudent.studentRollNo,
      },
    });
  }
});

// GET /api/complaints
app.get('/api/complaints', (req, res) => {
  const { status, category, severity, search } = req.query;

  let filtered = [...complaintsStore];

  if (status && status !== 'All') {
    filtered = filtered.filter((c) => c.status === status);
  }
  if (category && category !== 'All') {
    filtered = filtered.filter((c) => c.category === category);
  }
  if (severity && severity !== 'All') {
    filtered = filtered.filter((c) => c.severity === severity);
  }
  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.ticketId.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q) ||
        (c.studentName && c.studentName.toLowerCase().includes(q))
    );
  }

  // Sort by newest first
  filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json({ success: true, complaints: filtered });
});

// GET /api/complaints/:id
app.get('/api/complaints/:id', (req, res) => {
  const complaint = complaintsStore.find((c) => c.id === req.params.id || c.ticketId === req.params.id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }
  res.json({ success: true, complaint });
});

// POST /api/complaints - Create new complaint
app.post('/api/complaints', (req, res) => {
  const {
    title,
    description,
    category,
    department,
    severity,
    isAnonymous,
    studentName,
    studentRollNo,
    studentEmail,
    location,
    attachments,
  } = req.body;

  if (!title || !description || !category) {
    return res.status(400).json({ success: false, message: 'Title, description, and category are required.' });
  }

  const count = complaintsStore.length + 106;
  const ticketId = `CCS-2026-${count}`;
  const now = new Date().toISOString();

  // SLA Calculation based on severity
  let slaHours = 72;
  if (severity === 'Critical') slaHours = 12;
  else if (severity === 'High') slaHours = 24;
  else if (severity === 'Medium') slaHours = 48;

  const slaDeadline = new Date(Date.now() + slaHours * 3600 * 1000).toISOString();

  const newComplaint = {
    id: `c-${Date.now()}`,
    ticketId,
    title,
    description,
    category,
    department: department || DEPARTMENTS[0],
    severity: severity || 'Medium',
    status: 'Submitted',
    isAnonymous: Boolean(isAnonymous),
    studentName: isAnonymous ? undefined : studentName || 'Student',
    studentRollNo: isAnonymous ? undefined : studentRollNo || 'ST2026-N/A',
    studentEmail: isAnonymous ? undefined : studentEmail || 'student@college.edu',
    location: location || 'Campus Main',
    createdAt: now,
    updatedAt: now,
    slaDeadline,
    attachments: attachments || [],
    comments: [],
    statusHistory: [
      {
        status: 'Submitted',
        updatedBy: isAnonymous ? 'Anonymous Student' : studentName || 'Student',
        timestamp: now,
        note: 'Complaint officially registered on portal.',
      },
    ],
  };

  complaintsStore.unshift(newComplaint);

  res.status(201).json({ success: true, complaint: newComplaint });
});

// PATCH /api/complaints/:id - Update status, department, assignedTo, resolution
app.patch('/api/complaints/:id', (req, res) => {
  const index = complaintsStore.findIndex((c) => c.id === req.params.id || c.ticketId === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }

  const current = complaintsStore[index];
  const { status, department, assignedTo, resolutionSummary, updatedBy, statusNote, satisfactionRating, feedbackComment } = req.body;

  const now = new Date().toISOString();

  if (status && status !== current.status) {
    current.status = status;
    current.statusHistory.push({
      status: status,
      updatedBy: updatedBy || 'Grievance Admin',
      timestamp: now,
      note: statusNote || `Status updated to ${status}`,
    });
  }

  if (department) current.department = department;
  if (assignedTo !== undefined) current.assignedTo = assignedTo;
  if (resolutionSummary !== undefined) current.resolutionSummary = resolutionSummary;
  if (satisfactionRating !== undefined) current.satisfactionRating = satisfactionRating;
  if (feedbackComment !== undefined) current.feedbackComment = feedbackComment;

  current.updatedAt = now;
  complaintsStore[index] = current;

  res.json({ success: true, complaint: current });
});

// POST /api/complaints/:id/comments - Add student or admin comment
app.post('/api/complaints/:id/comments', (req, res) => {
  const complaint = complaintsStore.find((c) => c.id === req.params.id || c.ticketId === req.params.id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }

  const { author, role, content, isInternalNote } = req.body;
  if (!content) {
    return res.status(400).json({ success: false, message: 'Comment content is required.' });
  }

  const newComment = {
    id: `cm-${Date.now()}`,
    author: author || (role === 'Student' ? 'Student' : 'Admin'),
    role: role || 'Admin',
    content,
    timestamp: new Date().toISOString(),
    isInternalNote: Boolean(isInternalNote),
  };

  complaint.comments.push(newComment);
  complaint.updatedAt = new Date().toISOString();

  res.status(201).json({ success: true, comment: newComment, complaint });
});

// GET /api/stats - Dashboard metrics
app.get('/api/stats', (req, res) => {
  const total = complaintsStore.length;
  const pending = complaintsStore.filter((c) => c.status === 'Submitted' || c.status === 'Under Review').length;
  const inProgress = complaintsStore.filter((c) => c.status === 'In Progress').length;
  const resolved = complaintsStore.filter((c) => c.status === 'Resolved').length;
  const critical = complaintsStore.filter((c) => c.severity === 'Critical' && c.status !== 'Resolved').length;

  // Department breakdown
  const deptCountMap = {};
  DEPARTMENTS.forEach((dept) => {
    deptCountMap[dept] = { total: 0, resolved: 0, pending: 0 };
  });

  complaintsStore.forEach((c) => {
    if (!deptCountMap[c.department]) {
      deptCountMap[c.department] = { total: 0, resolved: 0, pending: 0 };
    }
    deptCountMap[c.department].total += 1;
    if (c.status === 'Resolved') deptCountMap[c.department].resolved += 1;
    else deptCountMap[c.department].pending += 1;
  });

  const departmentStats = Object.keys(deptCountMap).map((dept) => ({
    department: dept.replace('&', 'and'),
    total: deptCountMap[dept].total,
    resolved: deptCountMap[dept].resolved,
    pending: deptCountMap[dept].pending,
    avgHoursToResolve: 24,
  }));

  // Severity Distribution
  const severityMap = { Low: 0, Medium: 0, High: 0, Critical: 0 };
  complaintsStore.forEach((c) => {
    severityMap[c.severity] = (severityMap[c.severity] || 0) + 1;
  });

  res.json({
    success: true,
    stats: {
      total,
      pending,
      inProgress,
      resolved,
      critical,
      resolutionRate: total > 0 ? Math.round((resolved / total) * 100) : 0,
      departmentStats,
      severityMap,
    },
  });
});

// GET /api/faqs
app.get('/api/faqs', (req, res) => {
  res.json({ success: true, faqs: faqsStore });
});

// POST /api/ai/analyze - Gemini AI Complaint Categorization & Enhancement
app.post('/api/ai/analyze', async (req, res) => {
  const { title, description } = req.body;

  if (!title && !description) {
    return res.status(400).json({ success: false, message: 'Title or description required for AI analysis' });
  }

  const ai = getGeminiClient();
  if (!ai) {
    // Fallback heuristic if API key is not yet set
    return res.json({
      success: true,
      analysis: {
        suggestedCategory: 'Campus Infrastructure',
        suggestedDepartment: 'Estate Maintenance & Campus Facilities',
        suggestedSeverity: 'Medium',
        refinedTitle: title || 'College Maintenance Grievance',
        polishedDescription: description || 'Report regarding college campus facility maintenance.',
        keyTags: ['Campus Facility', 'Grievance'],
        urgencyScore: 5,
        actionableSteps: ['Inspect facility site', 'Assign maintenance engineer'],
      },
    });
  }

  try {
    const prompt = `Analyze this student college complaint and return structured JSON.
Complaint Title: "${title || ''}"
Complaint Description: "${description || ''}"

Departments available: ${JSON.stringify(DEPARTMENTS)}

Categories: ["Academics & Examination", "Hostel & Housing", "Mess & Canteen Hygiene", "Campus Infrastructure", "Harassment & Ragging", "Library & E-Resources", "Transport & Parking", "Finance & Fees", "IT & WiFi Services"]

Provide:
1. suggestedCategory (one of the exact categories above)
2. suggestedDepartment (one of the exact departments above)
3. suggestedSeverity ("Low" | "Medium" | "High" | "Critical")
4. refinedTitle (A clear, professional summary title)
5. polishedDescription (A well-structured, clear, formal grievance statement with bullet points if helpful)
6. keyTags (3-4 relevant tags)
7. urgencyScore (Integer 1-10)
8. actionableSteps (2-3 recommended actions for college grievance cell)`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedCategory: { type: Type.STRING },
            suggestedDepartment: { type: Type.STRING },
            suggestedSeverity: { type: Type.STRING },
            refinedTitle: { type: Type.STRING },
            polishedDescription: { type: Type.STRING },
            keyTags: { type: Type.ARRAY, items: { type: Type.STRING } },
            urgencyScore: { type: Type.INTEGER },
            actionableSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: [
            'suggestedCategory',
            'suggestedDepartment',
            'suggestedSeverity',
            'refinedTitle',
            'polishedDescription',
            'keyTags',
            'urgencyScore',
            'actionableSteps',
          ],
        },
      },
    });

    const jsonText = response.text?.trim() || '{}';
    const analysis = JSON.parse(jsonText);

    res.json({ success: true, analysis });
  } catch (error) {
    console.error('Gemini analyze error:', error);
    res.status(500).json({ success: false, message: error.message || 'AI analysis failed' });
  }
});

// POST /api/ai/respond - Gemini AI Admin Official Resolution Generator
app.post('/api/ai/respond', async (req, res) => {
  const { complaintTitle, complaintDescription, department, currentStatus, adminInstructions } = req.body;

  const ai = getGeminiClient();
  if (!ai) {
    return res.json({
      success: true,
      suggestedResponse: `Dear Student,

Thank you for reporting this issue regarding "${complaintTitle}". Our ${department || 'Grievance Cell'} has reviewed your ticket and initiated action. 

${adminInstructions ? `Action taken: ${adminInstructions}` : 'Our maintenance team is currently working on resolving this at the earliest.'}

Regards,
College Grievance Cell`,
    });
  }

  try {
    const prompt = `You are an empathetic, professional College Grievance Officer writing an official response to a student.
Complaint Title: "${complaintTitle}"
Complaint Details: "${complaintDescription}"
Department: "${department}"
Current Status: "${currentStatus}"
Admin Notes/Action Taken: "${adminInstructions || 'Issue investigated and scheduled for resolution.'}"

Write a polite, formal, clear official response to the student outlining actions taken, timeline, and contact information if further help is needed.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
    });

    res.json({ success: true, suggestedResponse: response.text });
  } catch (error) {
    console.error('Gemini respond error:', error);
    res.status(500).json({ success: false, message: error.message || 'AI response generation failed' });
  }
});

// ----------------------------------------------------
// VITE / STATIC SERVING
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
