/**
 * SkillLoop Demonstration Data
 * Clearly separated from future Flask API integration.
 * Replace window.SkillLoopData fetches with REST endpoints during backend phase.
 */
window.SkillLoopData = {
  currentUser: {
    id: 'usr_101',
    name: 'Aarav Mehta',
    handle: '@aarav.m',
    initials: 'AM',
    photo: 'assets/img/avatar-aarav.jpg',
    tint: 1,
    email: 'aarav.mehta@skillloop.demo',
    role: 'Product Designer & Frontend Mentor',
    location: 'Bengaluru, India',
    timezone: 'IST (UTC+5:30)',
    availability: 'Weekday Evenings & Saturdays',
    languages: ['English', 'Hindi', 'Tamil'],
    bio: 'Product Designer focused on design systems, accessible HTML/CSS, and usability testing. Currently trading UI/UX mentoring for Python backend & SQL data modeling.',
    education: 'B.Des in Interaction Design, IIT Bombay',
    experience: '6+ years (Lead Product Designer, FinStack)',
    interests: ['Design Systems', 'Python', 'Data Visualization', 'Technical Writing'],
    profileCompletion: 88,
    reputationPoints: 1420,
    rating: 4.9,
    reviewCount: 28,
    sessionsCompleted: 31,
    responseTime: '< 2 hrs',
    skillsOffered: [
      { id: 'sk_1', name: 'Figma & Design Systems', category: 'Design', level: 'Expert', proficiency: 95, sessions: 19 },
      { id: 'sk_2', name: 'HTML5 / CSS3 Architecture', category: 'Engineering', level: 'Advanced', proficiency: 86, sessions: 12 },
      { id: 'sk_3', name: 'UX Research & Usability Testing', category: 'Design', level: 'Advanced', proficiency: 82, sessions: 8 }
    ],
    skillsWanted: [
      { id: 'sk_4', name: 'Python & Flask Basics', category: 'Engineering', level: 'Beginner', progress: 65, partner: 'Maya Lin' },
      { id: 'sk_5', name: 'SQL & Data Modeling', category: 'Data', level: 'Intermediate', progress: 40, partner: 'Lucas Vance' }
    ]
  },

  categories: [
    { id: 'cat_1', name: 'Engineering', label: 'Engineering & Code', count: 142, mentors: 68, learners: 118, demand: 'High', icon: 'bi-code-slash', description: 'Python, Flask, JavaScript, Git, testing, and system design.' },
    { id: 'cat_2', name: 'Design', label: 'Design & Creative', count: 98, mentors: 52, learners: 84, demand: 'High', icon: 'bi-palette', description: 'Figma, design systems, UX research, accessibility, and motion.' },
    { id: 'cat_3', name: 'Data', label: 'Data & Analytics', count: 64, mentors: 31, learners: 59, demand: 'Rising', icon: 'bi-bar-chart', description: 'SQL, Pandas, statistics, dashboards, and data storytelling.' },
    { id: 'cat_4', name: 'Languages', label: 'Languages & Writing', count: 115, mentors: 61, learners: 92, demand: 'Steady', icon: 'bi-translate', description: 'Conversation practice, UX copywriting, and technical editing.' },
    { id: 'cat_5', name: 'Product', label: 'Product & Business', count: 76, mentors: 39, learners: 63, demand: 'Steady', icon: 'bi-briefcase', description: 'Roadmaps, discovery interviews, pricing, and public speaking.' },
    { id: 'cat_6', name: 'Audio', label: 'Music & Audio', count: 43, mentors: 24, learners: 35, demand: 'Niche', icon: 'bi-music-note-beamed', description: 'Guitar fundamentals, podcast editing, and sound mixing.' }
  ],

  skillsCatalog: [
    { id: 'SKL-01', name: 'Python & Flask APIs', category: 'Engineering', mentors: 28, learners: 54, demand: 'High', status: 'Active' },
    { id: 'SKL-02', name: 'JavaScript ES6+ & DOM', category: 'Engineering', mentors: 34, learners: 49, demand: 'High', status: 'Active' },
    { id: 'SKL-03', name: 'Git & Pull Request Workflows', category: 'Engineering', mentors: 22, learners: 38, demand: 'Steady', status: 'Active' },
    { id: 'SKL-04', name: 'Figma & Design Systems', category: 'Design', mentors: 31, learners: 61, demand: 'High', status: 'Active' },
    { id: 'SKL-05', name: 'UX Research & Testing', category: 'Design', mentors: 19, learners: 32, demand: 'Rising', status: 'Active' },
    { id: 'SKL-06', name: 'Accessibility (WCAG AA)', category: 'Design', mentors: 12, learners: 27, demand: 'Rising', status: 'Active' },
    { id: 'SKL-07', name: 'SQL & Query Optimization', category: 'Data', mentors: 17, learners: 41, demand: 'High', status: 'Active' },
    { id: 'SKL-08', name: 'Pandas & Data Cleaning', category: 'Data', mentors: 14, learners: 29, demand: 'Rising', status: 'Active' },
    { id: 'SKL-09', name: 'Spanish Conversation', category: 'Languages', mentors: 26, learners: 44, demand: 'Steady', status: 'Active' },
    { id: 'SKL-10', name: 'UX Copywriting', category: 'Languages', mentors: 15, learners: 23, demand: 'Steady', status: 'Active' },
    { id: 'SKL-11', name: 'Product Discovery', category: 'Product', mentors: 16, learners: 25, demand: 'Steady', status: 'Active' },
    { id: 'SKL-12', name: 'Podcast Audio Editing', category: 'Audio', mentors: 9, learners: 14, demand: 'Niche', status: 'Review' }
  ],

  partners: [
    {
      id: 'usr_201', name: 'Maya Lin', initials: 'ML', photo: 'assets/img/avatar-maya.jpg', tint: 2, title: 'Staff Backend Engineer',
      location: 'Singapore', timezone: 'SGT (UTC+8)', category: 'Engineering',
      availability: 'Weekends & Evenings', experience: '7 years', matchScore: 96,
      rating: 4.9, reviews: 34, sessionsDone: 42, responseTime: '< 1 hr', status: 'Connected',
      teaches: ['Python & Flask APIs', 'PostgreSQL', 'API Design'],
      wants: ['Figma & Design Systems', 'UX Research & Testing'],
      bio: 'Building distributed Python services by day. Eager to learn systematic UI design and component libraries.'
    },
    {
      id: 'usr_202', name: 'Lucas Vance', initials: 'LV', photo: 'assets/img/avatar-lucas.jpg', tint: 1, title: 'Data Scientist',
      location: 'Toronto, Canada', timezone: 'EST (UTC-5)', category: 'Data',
      availability: 'Weekday Mornings', experience: '5 years', matchScore: 91,
      rating: 4.8, reviews: 21, sessionsDone: 26, responseTime: '< 3 hrs', status: 'Connected',
      teaches: ['SQL & Query Optimization', 'Pandas', 'Statistics'],
      wants: ['HTML5 / CSS3 Architecture', 'Technical Writing'],
      bio: 'Turning messy datasets into clear stories. Looking to sharpen frontend layout and presentation skills.'
    },
    {
      id: 'usr_203', name: 'Sofia Alvarez', initials: 'SA', photo: 'assets/img/avatar-sofia.jpg', tint: 3, title: 'Bilingual Content Strategist',
      location: 'Madrid, Spain', timezone: 'CET (UTC+1)', category: 'Languages',
      availability: 'Flexible', experience: '4 years', matchScore: 87,
      rating: 5.0, reviews: 19, sessionsDone: 22, responseTime: '< 2 hrs', status: 'Pending',
      teaches: ['Spanish Conversation', 'UX Copywriting'],
      wants: ['Figma & Design Systems', 'Product Analytics'],
      bio: 'Helping product teams write clearer interfaces. Currently transitioning into product design.'
    },
    {
      id: 'usr_204', name: 'Noah Kim', initials: 'NK', tint: 1, title: 'Full-Stack Developer',
      location: 'Seoul, South Korea', timezone: 'KST (UTC+9)', category: 'Engineering',
      availability: 'Weekends', experience: '3 years', matchScore: 84,
      rating: 4.7, reviews: 14, sessionsDone: 17, responseTime: '< 5 hrs', status: 'Available',
      teaches: ['JavaScript ES6+ & DOM', 'Git & Pull Request Workflows', 'Docker'],
      wants: ['UX Research & Testing', 'Public Speaking'],
      bio: 'Always glad to trade practical coding sessions for usability testing feedback.'
    },
    {
      id: 'usr_205', name: 'Priya Nair', initials: 'PN', tint: 2, title: 'Design Systems Lead',
      location: 'Kochi, India', timezone: 'IST (UTC+5:30)', category: 'Design',
      availability: 'Weekday Evenings', experience: '8 years', matchScore: 82,
      rating: 4.9, reviews: 29, sessionsDone: 35, responseTime: '< 2 hrs', status: 'Available',
      teaches: ['Accessibility (WCAG AA)', 'Figma Variables'],
      wants: ['SQL & Query Optimization', 'Python & Flask APIs'],
      bio: 'Passionate about accessible interfaces and clean design tokens. Learning backend automation.'
    },
    {
      id: 'usr_206', name: 'Daniel Okafor', initials: 'DO', tint: 3, title: 'Product Manager',
      location: 'London, UK', timezone: 'GMT (UTC+0)', category: 'Product',
      availability: 'Flexible', experience: '6 years', matchScore: 79,
      rating: 4.8, reviews: 16, sessionsDone: 19, responseTime: '< 4 hrs', status: 'Available',
      teaches: ['Product Discovery', 'Interview Synthesis'],
      wants: ['HTML5 / CSS3 Architecture', 'SQL & Query Optimization'],
      bio: 'Running B2B discovery cycles. Hoping to build interactive prototypes directly in HTML/CSS.'
    },
    {
      id: 'usr_207', name: 'Hana Sato', initials: 'HS', tint: 4, title: 'Audio Producer',
      location: 'Osaka, Japan', timezone: 'JST (UTC+9)', category: 'Audio',
      availability: 'Weekends', experience: '5 years', matchScore: 74,
      rating: 4.9, reviews: 12, sessionsDone: 15, responseTime: '< 6 hrs', status: 'Available',
      teaches: ['Podcast Audio Editing', 'Voice Mastering'],
      wants: ['Figma & Design Systems', 'Spanish Conversation'],
      bio: 'Producing weekly tech podcasts. Looking to design cleaner show artwork and practice Spanish.'
    },
    {
      id: 'usr_208', name: 'Rohan Kulkarni', initials: 'RK', tint: 2, title: 'Data Engineer',
      location: 'Pune, India', timezone: 'IST (UTC+5:30)', category: 'Data',
      availability: 'Weekday Mornings', experience: '4 years', matchScore: 89,
      rating: 4.8, reviews: 18, sessionsDone: 21, responseTime: '< 2 hrs', status: 'Available',
      teaches: ['SQL & Query Optimization', 'Data Pipelines'],
      wants: ['Accessibility (WCAG AA)', 'UX Research & Testing'],
      bio: 'Enjoy teaching practical SQL indexing and query plans to designers and analysts.'
    }
  ],

  /* USR-01 Pipeline stages: pending -> accepted -> active -> completed / declined */
  requests: [
    { id: 'REQ-401', partner: 'Maya Lin', initials: 'ML', tint: 2, offer: 'Figma & Design Systems', want: 'Python & Flask APIs', stage: 'pending', status: 'Pending', direction: 'received', date: '2h ago', sessions: 0, note: 'Would love to swap two 1-hour weekly sessions focused on REST APIs and design tokens.' },
    { id: 'REQ-402', partner: 'Priya Nair', initials: 'PN', tint: 2, offer: 'HTML5 / CSS3 Architecture', want: 'Accessibility (WCAG AA)', stage: 'pending', status: 'Pending', direction: 'received', date: '5h ago', sessions: 0, note: 'Looking to audit semantic landmarks together before your next launch.' },
    { id: 'REQ-403', partner: 'Sofia Alvarez', initials: 'SA', tint: 3, offer: 'Figma & Design Systems', want: 'Spanish Conversation', stage: 'pending', status: 'Pending', direction: 'sent', date: '2d ago', sessions: 0, note: 'Hi Sofia, happy to review your Figma case study in exchange for conversational Spanish.' },
    { id: 'REQ-404', partner: 'Lucas Vance', initials: 'LV', tint: 1, offer: 'HTML5 / CSS3 Architecture', want: 'SQL & Query Optimization', stage: 'accepted', status: 'Accepted', direction: 'received', date: 'Yesterday', sessions: 1, note: 'Confirmed for Thursday morning slots. First session agenda shared in chat.' },
    { id: 'REQ-405', partner: 'Rohan Kulkarni', initials: 'RK', tint: 2, offer: 'UX Research & Usability Testing', want: 'SQL & Query Optimization', stage: 'accepted', status: 'Accepted', direction: 'sent', date: '3d ago', sessions: 0, note: 'Excited to kick off with ERD design and sample queries.' },
    { id: 'REQ-406', partner: 'Maya Lin', initials: 'ML', tint: 2, offer: 'Design Token Audits', want: 'Flask Blueprints', stage: 'active', status: 'Active', direction: 'received', date: '1w ago', sessions: 3, note: '3 of 6 planned sessions finished. Building a small bookmarking API next.' },
    { id: 'REQ-407', partner: 'Daniel Okafor', initials: 'DO', tint: 3, offer: 'HTML5 / CSS3 Architecture', want: 'Product Discovery', stage: 'active', status: 'Active', direction: 'sent', date: '2w ago', sessions: 2, note: 'Sharing landing page wireframe critiques every Tuesday.' },
    { id: 'REQ-408', partner: 'Noah Kim', initials: 'NK', tint: 1, offer: 'UX Research & Testing', want: 'Git Workflows', stage: 'closed', status: 'Declined', direction: 'sent', date: 'Last week', sessions: 0, note: 'Schedule conflict on weekends — will revisit next month.' },
    { id: 'REQ-409', partner: 'Hana Sato', initials: 'HS', tint: 4, offer: 'Figma & Design Systems', want: 'Podcast Audio Editing', stage: 'closed', status: 'Completed', direction: 'received', date: '3w ago', sessions: 4, note: 'Finished 4-session swap with mutual 5-star reviews.' }
  ],

  /* USR-09 Calendar sessions (day = day in December 2026) */
  sessions: [
    { id: 'SES-91', title: 'Flask Routing & Blueprints', partner: 'Maya Lin', initials: 'ML', day: 31, time: '19:00', duration: '60 min', status: 'Upcoming', type: 'Learning', notes: 'Cover app factory, blueprints, and error handlers.' },
    { id: 'SES-92', title: 'Design Tokens & Auto-Layout', partner: 'Lucas Vance', initials: 'LV', day: 28, time: '09:00', duration: '45 min', status: 'Completed', type: 'Teaching', notes: 'Mapped Primer colour scale to Figma variables.' },
    { id: 'SES-93', title: 'SQL Joins & Indexing', partner: 'Lucas Vance', initials: 'LV', day: 24, time: '10:00', duration: '60 min', status: 'Completed', type: 'Learning', notes: 'Reviewed EXPLAIN plans and covering indexes.' },
    { id: 'SES-94', title: 'Product Discovery Interviews', partner: 'Daniel Okafor', initials: 'DO', day: 22, time: '18:30', duration: '45 min', status: 'Completed', type: 'Learning', notes: 'Practiced non-leading question scripts.' },
    { id: 'SES-95', title: 'Accessibility Audit Basics', partner: 'Noah Kim', initials: 'NK', day: 18, time: '15:00', duration: '45 min', status: 'Cancelled', type: 'Teaching', notes: 'Partner rescheduled due to release sprint.' },
    { id: 'SES-96', title: 'Flask SQLAlchemy Relations', partner: 'Maya Lin', initials: 'ML', day: 14, time: '19:00', duration: '60 min', status: 'Completed', type: 'Learning', notes: 'One-to-many schema walkthrough.' },
    { id: 'SES-97', title: 'Semantic HTML Workshop', partner: 'Daniel Okafor', initials: 'DO', day: 11, time: '18:30', duration: '45 min', status: 'Completed', type: 'Teaching', notes: 'Rebuilt pricing comparison cleanly.' },
    { id: 'SES-98', title: 'Usability Script Review', partner: 'Priya Nair', initials: 'PN', day: 29, time: '17:30', duration: '45 min', status: 'Upcoming', type: 'Teaching', notes: 'Check contrast & keyboard focus flows.' },
    { id: 'SES-99', title: 'Python Error Handling Q&A', partner: 'Maya Lin', initials: 'ML', day: 27, time: '19:00', duration: '30 min', status: 'Upcoming', type: 'Learning', notes: 'Quick checkpoint before REST endpoints.' }
  ],

  /* USR-07 Helpdesk 3-pane conversation threads */
  conversations: [
    {
      id: 'CONV-01', partner: 'Maya Lin', initials: 'ML', tint: 2, role: 'Staff Backend Engineer',
      status: 'Active Swap', priority: 'Next: Today 7:00 PM', matchScore: 96,
      online: true, unread: 1, offering: 'Python & Flask APIs', wanting: 'Figma & Design Systems',
      lastMsg: 'Uploaded the blueprint starter repo link.', time: '10:42 AM',
      timeline: [
        { label: 'Request accepted', time: 'Dec 10, 09:12', done: true },
        { label: 'Session 1: Virtualenvs', time: 'Dec 14, 19:00', done: true },
        { label: 'Session 2: Blueprints', time: 'Dec 31, 19:00', done: false }
      ],
      related: ['Flask Starter Notes', 'Design Token Audit Doc'],
      messages: [
        { id: 'm1', author: 'Maya Lin', initials: 'ML', sender: 'them', time: '10:30 AM', text: 'Hey Aarav — looking forward to our Python-for-Figma session tonight. I put together a clean Flask blueprint example so we can trace each route live.' },
        { id: 'm2', author: 'Aarav Mehta', initials: 'AM', sender: 'me', time: '10:35 AM', text: 'Awesome, thank you! I also cleaned up the component spacing tokens file so we can review how variables map directly to CSS custom properties.' },
        { id: 'm3', author: 'Maya Lin', initials: 'ML', sender: 'them', time: '10:42 AM', text: 'Uploaded the blueprint starter repo link. Let us walk through error handlers and pagination queries in the first 30 minutes, then switch to Figma.' }
      ]
    },
    {
      id: 'CONV-02', partner: 'Lucas Vance', initials: 'LV', tint: 1, role: 'Data Scientist',
      status: 'Accepted', priority: 'Scheduled', matchScore: 91,
      online: false, unread: 0, offering: 'SQL & Query Optimization', wanting: 'HTML5 / CSS3 Architecture',
      lastMsg: 'Here is the indexing cheat sheet from Tuesday.', time: 'Yesterday',
      timeline: [
        { label: 'Request accepted', time: 'Dec 18, 14:20', done: true },
        { label: 'Session 1: SQL Joins', time: 'Dec 24, 10:00', done: true },
        { label: 'Session 2: CSS Grid', time: 'Jan 03, 09:00', done: false }
      ],
      related: ['EXPLAIN Plan Notes'],
      messages: [
        { id: 'm4', author: 'Aarav Mehta', initials: 'AM', sender: 'me', time: 'Yesterday', text: 'Thanks again for the SQL joins walkthrough — composite indexes finally clicked.' },
        { id: 'm5', author: 'Lucas Vance', initials: 'LV', sender: 'them', time: 'Yesterday', text: 'Here is the indexing cheat sheet from Tuesday. Excited to refactor my portfolio layout next week.' }
      ]
    },
    {
      id: 'CONV-03', partner: 'Priya Nair', initials: 'PN', tint: 2, role: 'Design Systems Lead',
      status: 'Pending', priority: 'Awaiting reply', matchScore: 82,
      online: true, unread: 0, offering: 'Accessibility (WCAG AA)', wanting: 'HTML5 / CSS3 Architecture',
      lastMsg: 'Happy to review keyboard focus states!', time: '2d ago',
      timeline: [
        { label: 'Request received', time: 'Dec 29, 11:05', done: true },
        { label: 'Schedule intro call', time: 'Pending', done: false }
      ],
      related: ['WCAG AA Checklist'],
      messages: [
        { id: 'm6', author: 'Priya Nair', initials: 'PN', sender: 'them', time: '2d ago', text: 'Happy to review keyboard focus states and ARIA live regions on your dashboard tables.' }
      ]
    }
  ],

  /* USR-04 Frappe LMS Learning Tracks (Content + Right Outline) */
  learningTracks: [
    {
      id: 'trk_1',
      title: 'Python & Flask Basics',
      partner: 'Maya Lin',
      category: 'Engineering',
      progress: 60,
      modules: [
        { id: 'mod_1', title: '1. Virtual environments & project layout', duration: '25 min', status: 'done', summary: 'Set up venv, requirements.txt, and clean separation between static assets, templates, and blueprints.', checklist: ['Create isolated venv', 'Organize config vs routes', 'Add .gitignore defaults'], notes: 'Completed on Dec 14 with Maya.' },
        { id: 'mod_2', title: '2. Routing, URL rules & HTTP methods', duration: '45 min', status: 'done', summary: 'Map clean REST paths, validate query parameters, and return predictable HTTP status codes.', checklist: ['GET/POST route definitions', 'Dynamic path converters', 'Custom 404 handler'], notes: 'Built demo /skills endpoint.' },
        { id: 'mod_3', title: '3. Application factory & Blueprints', duration: '60 min', status: 'done', summary: 'Split auth, dashboard, and admin routes into modular blueprints with shared layout templates.', checklist: ['create_app() pattern', 'Register 3 blueprints', 'Jinja2 layout inheritance'], notes: 'Ready for backend phase handoff.' },
        { id: 'mod_4', title: '4. Form validation & CSRF protection', duration: '50 min', status: 'current', summary: 'Mirror client-side validation rules on the server using explicit schemas and safe error messages.', checklist: ['Validate required & email fields', 'Return field-level JSON errors', 'Add CSRF tokens to forms'], notes: 'Scheduled for tonight at 7:00 PM.' },
        { id: 'mod_5', title: '5. SQLAlchemy models & migrations', duration: '60 min', status: 'upcoming', summary: 'Model Users, Skills, ExchangeRequests, Sessions, and Reviews with clean foreign keys and indexes.', checklist: ['Define core tables', 'Write seed script', 'Index search columns'], notes: 'Upcoming next week.' }
      ]
    },
    {
      id: 'trk_2',
      title: 'SQL & Data Modeling',
      partner: 'Lucas Vance',
      category: 'Data',
      progress: 40,
      modules: [
        { id: 'dmod_1', title: '1. Normalization & relational keys', duration: '40 min', status: 'done', summary: 'Structure many-to-many skill mappings cleanly with junction tables.', checklist: ['1NF / 2NF / 3NF review', 'Composite primary keys', 'Foreign key cascades'], notes: 'Completed Dec 20.' },
        { id: 'dmod_2', title: '2. Joins, CTEs & aggregation', duration: '60 min', status: 'done', summary: 'Write readable CTE queries for compatibility matching and session counts.', checklist: ['LEFT vs INNER JOIN', 'GROUP BY with HAVING', 'FILTER clauses'], notes: 'Completed Dec 24.' },
        { id: 'dmod_3', title: '3. Indexes & query plans', duration: '45 min', status: 'current', summary: 'Read EXPLAIN ANALYZE output and design covering indexes for dashboard tables.', checklist: ['Sequential vs index scan', 'Composite index order', 'Pagination performance'], notes: 'In progress.' },
        { id: 'dmod_4', title: '4. Reporting views & retention cohorts', duration: '50 min', status: 'upcoming', summary: 'Power admin analytics with fast aggregated views.', checklist: ['Weekly cohort query', 'Completion rate metric'], notes: 'Upcoming.' },
        { id: 'dmod_5', title: '5. Backup & safe migration habits', duration: '35 min', status: 'upcoming', summary: 'Plan zero-downtime schema edits before launch.', checklist: ['Expand-and-contract pattern', 'Rollback dry run'], notes: 'Upcoming.' }
      ]
    }
  ],

  /* USR-08 Notifications / Feed */
  notifications: [
    { id: 'not_1', type: 'request', title: 'Maya Lin sent a new exchange request', context: 'Figma & Design Systems ↔ Python & Flask APIs', time: '2h ago', unread: true },
    { id: 'not_2', type: 'request', title: 'Priya Nair requested an Accessibility audit swap', context: 'HTML5 / CSS3 Architecture ↔ WCAG AA', time: '5h ago', unread: true },
    { id: 'not_3', type: 'session', title: 'Reminder: Flask Routing & Blueprints starts today at 19:00', context: 'With Maya Lin · 60 min', time: '6h ago', unread: true },
    { id: 'not_4', type: 'message', title: 'Maya Lin uploaded the blueprint starter repo link', context: 'Direct message · Active Swap', time: 'Yesterday', unread: false },
    { id: 'not_5', type: 'achievement', title: 'Unlocked "Consistent Mentor" badge', context: 'Completed 10+ verified teaching sessions (+150 pts)', time: '2d ago', unread: false },
    { id: 'not_6', type: 'session', title: 'Lucas Vance marked SQL Joins & Indexing completed', context: 'Leave a review to earn +20 reputation', time: '6d ago', unread: false }
  ],

  /* USR-08 Community Feed */
  communityGroups: [
    { id: 'all', name: 'All Discussions', count: 6, icon: 'bi-chat-square-text' },
    { id: 'design-code', name: 'Designers Learning Code', count: 2, icon: 'bi-braces' },
    { id: 'python-data', name: 'Python & Data Peers', count: 2, icon: 'bi-database' },
    { id: 'languages', name: 'Bilingual Coffee Chats', count: 1, icon: 'bi-translate' },
    { id: 'meta', name: 'Exchange Best Practices', count: 1, icon: 'bi-check2-square' }
  ],

  discussions: [
    { id: 'd1', group: 'meta', pinned: true, unread: true, title: 'Template: How we structure a productive 60-minute skill swap', author: 'Maya Lin', initials: 'ML', time: '2h ago', replies: 24, tags: ['guide', 'format'], excerpt: '25 min partner teaches, 25 min you teach, 10 min next-session checklist and shared resources.' },
    { id: 'd2', group: 'python-data', pinned: false, unread: true, title: 'Best small project to practice Flask blueprints + SQLite?', author: 'Aarav Mehta', initials: 'AM', time: '5h ago', replies: 9, tags: ['flask', 'beginner'], excerpt: 'Looking for a weekend-sized project scope that mirrors real production patterns without boilerplate.' },
    { id: 'd3', group: 'design-code', pinned: false, unread: false, title: 'Polaris COL-03 light & dark token walkthrough for CSS learners', author: 'Priya Nair', initials: 'PN', time: '1d ago', replies: 17, tags: ['css', 'a11y'], excerpt: 'Why separating near-black primary actions from blue links prevents cluttered UIs.' },
    { id: 'd4', group: 'languages', pinned: false, unread: false, title: 'Hosting 30-min Spanish/English intro chats this Saturday', author: 'Sofia Alvarez', initials: 'SA', time: '2d ago', replies: 12, tags: ['spanish', 'meetup'], excerpt: 'Drop your timezone below and I will pair everyone by speaking level.' },
    { id: 'd5', group: 'python-data', pinned: false, unread: false, title: 'How EXPLAIN ANALYZE caught a missing composite index', author: 'Rohan Kulkarni', initials: 'RK', time: '3d ago', replies: 14, tags: ['sql', 'perf'], excerpt: 'Before/after notes from speeding up a pagination query from 420ms to 6ms.' },
    { id: 'd6', group: 'design-code', pinned: false, unread: false, title: 'Responsive data tables: card list fallback under 768px', author: 'Noah Kim', initials: 'NK', time: '4d ago', replies: 8, tags: ['responsive', 'tables'], excerpt: 'Sharing a clean CSS pattern so mobile users never deal with cramped horizontal scrolling.' }
  ],

  reviews: {
    received: [
      { id: 'rev_1', author: 'Maya Lin', initials: 'ML', rating: 5, skill: 'Figma & Design Systems', date: 'Dec 20, 2026', comment: 'Aarav broke down design tokens and auto-layout constraints so clearly that we immediately cleaned up our shared library.' },
      { id: 'rev_2', author: 'Lucas Vance', initials: 'LV', rating: 5, skill: 'HTML5 / CSS3 Architecture', date: 'Dec 15, 2026', comment: 'Super structured walkthrough of CSS grid and responsive breakpoints. Zero fluff.' },
      { id: 'rev_3', author: 'Hana Sato', initials: 'HS', rating: 5, skill: 'Figma & Design Systems', date: 'Dec 04, 2026', comment: 'Warm, punctual, and sent detailed follow-up notes after every session.' },
      { id: 'rev_4', author: 'Daniel Okafor', initials: 'DO', rating: 4, skill: 'HTML5 / CSS3 Architecture', date: 'Nov 26, 2026', comment: 'Great practical feedback on semantic landmarks and accessible forms.' }
    ],
    given: [
      { id: 'rev_5', author: 'Maya Lin', initials: 'ML', rating: 5, skill: 'Python & Flask APIs', date: 'Dec 22, 2026', comment: 'Best backend mentor I have worked with. Explained blueprints and error handling cleanly.' },
      { id: 'rev_6', author: 'Lucas Vance', initials: 'LV', rating: 5, skill: 'SQL & Query Optimization', date: 'Dec 24, 2026', comment: 'EXPLAIN plans finally make sense thanks to Lucas.' }
    ]
  },

  achievements: [
    { id: 'ach_1', title: 'Consistent Mentor', category: 'Teaching', desc: 'Complete 10+ verified teaching sessions', earned: true, date: 'Dec 29, 2026', points: 150, icon: 'bi-award' },
    { id: 'ach_2', title: 'Fast Responder', category: 'Reliability', desc: 'Reply to exchange requests within 4 hours', earned: true, date: 'Dec 12, 2026', points: 100, icon: 'bi-lightning-charge' },
    { id: 'ach_3', title: 'Verified Profile', category: 'Trust', desc: 'Verify email and add 3+ skills with proficiency', earned: true, date: 'Oct 18, 2026', points: 50, icon: 'bi-patch-check' },
    { id: 'ach_4', title: '5-Star Streak', category: 'Quality', desc: 'Receive 5 consecutive 5-star peer reviews', earned: true, date: 'Dec 20, 2026', points: 200, icon: 'bi-star' },
    { id: 'ach_5', title: 'Polyglot Learner', category: 'Growth', desc: 'Complete 5 sessions across 3 distinct categories', earned: false, progress: 60, points: 250, icon: 'bi-compass' },
    { id: 'ach_6', title: 'Community Guide', category: 'Community', desc: 'Share 3 accepted guides in Discussions', earned: false, progress: 33, points: 300, icon: 'bi-book' }
  ],

  /* ADM-01 OpenObserve Operational Health */
  adminServices: [
    { name: 'auth-service', status: 'healthy', errRate: '0.0%', latency: '28ms', volume: '12.4k' },
    { name: 'partner-matcher', status: 'healthy', errRate: '0.1%', latency: '94ms', volume: '4.1k' },
    { name: 'messaging-relay', status: 'healthy', errRate: '0.0%', latency: '41ms', volume: '8.7k' },
    { name: 'session-scheduler', status: 'degraded', errRate: '1.8%', latency: '310ms', volume: '1.9k' },
    { name: 'search-index', status: 'healthy', errRate: '0.0%', latency: '36ms', volume: '19.2k' },
    { name: 'email-notifier', status: 'healthy', errRate: '0.2%', latency: '142ms', volume: '3.2k' }
  ],

  /* ADM-02 Rich Admin Users Table (12 rows for real sort, filter, pagination & bulk actions) */
  adminUsers: [
    { id: 'U-1042', name: 'Aarav Mehta', email: 'aarav.mehta@skillloop.demo', role: 'Mentor', skills: 5, exchanges: 14, rating: 4.9, status: 'Active', joined: '2026-10-12' },
    { id: 'U-1043', name: 'Maya Lin', email: 'maya.lin@skillloop.demo', role: 'Mentor', skills: 4, exchanges: 19, rating: 4.9, status: 'Active', joined: '2026-09-03' },
    { id: 'U-1044', name: 'Lucas Vance', email: 'lucas.vance@skillloop.demo', role: 'Both', skills: 3, exchanges: 11, rating: 4.8, status: 'Active', joined: '2026-11-01' },
    { id: 'U-1045', name: 'Elena Rostova', email: 'elena.r@skillloop.demo', role: 'Learner', skills: 2, exchanges: 1, rating: 2.8, status: 'Suspended', joined: '2026-12-08' },
    { id: 'U-1046', name: 'Devon Brooks', email: 'devon.b@skillloop.demo', role: 'Both', skills: 6, exchanges: 8, rating: 3.4, status: 'Reported', joined: '2026-10-21' },
    { id: 'U-1047', name: 'Sofia Alvarez', email: 'sofia.a@skillloop.demo', role: 'Mentor', skills: 4, exchanges: 16, rating: 5.0, status: 'Active', joined: '2026-09-17' },
    { id: 'U-1048', name: 'Noah Kim', email: 'noah.k@skillloop.demo', role: 'Both', skills: 5, exchanges: 9, rating: 4.7, status: 'Active', joined: '2026-11-11' },
    { id: 'U-1049', name: 'Priya Nair', email: 'priya.n@skillloop.demo', role: 'Mentor', skills: 7, exchanges: 22, rating: 4.9, status: 'Active', joined: '2026-08-29' },
    { id: 'U-1050', name: 'Daniel Okafor', email: 'daniel.o@skillloop.demo', role: 'Both', skills: 3, exchanges: 12, rating: 4.8, status: 'Active', joined: '2026-10-05' },
    { id: 'U-1051', name: 'Hana Sato', email: 'hana.s@skillloop.demo', role: 'Mentor', skills: 4, exchanges: 7, rating: 4.9, status: 'Active', joined: '2026-11-24' },
    { id: 'U-1052', name: 'Rohan Kulkarni', email: 'rohan.k@skillloop.demo', role: 'Both', skills: 5, exchanges: 13, rating: 4.8, status: 'Active', joined: '2026-09-30' },
    { id: 'U-1053', name: 'Marcus Chen', email: 'marcus.c@skillloop.demo', role: 'Learner', skills: 2, exchanges: 2, rating: 3.9, status: 'Reported', joined: '2026-12-19' }
  ],

  /* ADM-02 Dense Incident / Reports Triage */
  adminReports: [
    { id: 'INC-108', severity: 'P0', status: 'Open', title: 'Repeated session no-shows without notice', target: 'Devon Brooks', targetId: 'U-1046', reporter: 'Sofia Alvarez', region: 'NA', category: 'reliability', count: 3, lastEvent: '2h ago', details: 'Missed 2 scheduled Spanish/Figma sessions on Dec 27 and Dec 29 without replying to reminders.' },
    { id: 'INC-107', severity: 'P1', status: 'Reviewing', title: 'Unsolicited external course promotion in DM', target: 'Marcus Chen', targetId: 'U-1053', reporter: 'Priya Nair', region: 'APAC', category: 'spam', count: 2, lastEvent: '6h ago', details: 'Sent commercial checkout link after exchange request was declined.' },
    { id: 'INC-106', severity: 'P1', status: 'Open', title: 'Duplicate profile skills mismatch', target: 'Devon Brooks', targetId: 'U-1046', reporter: 'Noah Kim', region: 'NA', category: 'trust', count: 1, lastEvent: '1d ago', details: 'Advertised Senior Kubernetes mentoring but requested basic git help during intro.' },
    { id: 'INC-105', severity: 'P0', status: 'Resolved', title: 'Promotional spam in direct messages', target: 'Elena Rostova', targetId: 'U-1045', reporter: 'Noah Kim', region: 'EU', category: 'spam', count: 5, lastEvent: '3d ago', details: 'Account suspended after verified spam across 5 member threads.' },
    { id: 'INC-104', severity: 'P2', status: 'Dismissed', title: 'Timezone confusion on reschedule request', target: 'Lucas Vance', targetId: 'U-1044', reporter: 'Daniel Okafor', region: 'NA', category: 'scheduling', count: 1, lastEvent: '5d ago', details: 'Mutual misunderstanding of EST vs GMT; both parties confirmed resolution.' }
  ],

  /* ADM-08 Flagsmith Feature Flags */
  featureFlags: [
    { id: 'ff_reg', name: 'open_user_registration', desc: 'Allow new members to create accounts without invite codes.', enabled: true, tags: ['core', 'growth'], risk: 'low' },
    { id: 'ff_verify', name: 'require_email_verification', desc: 'Block sending exchange requests until email address is verified.', enabled: true, tags: ['safety', 'auth'], risk: 'high' },
    { id: 'ff_kanban', name: 'requests_kanban_pipeline', desc: 'Enable Frappe-style Kanban board toggle on Exchange Requests.', enabled: true, tags: ['ux', 'beta'], risk: 'low' },
    { id: 'ff_cal', name: 'calendar_ics_export', desc: 'Allow learners to export scheduled sessions as .ics files.', enabled: false, tags: ['beta', 'sessions'], risk: 'low' },
    { id: 'ff_auto_mod', name: 'dm_spam_link_filter', desc: 'Flag outbound messages containing suspicious payment URLs.', enabled: true, tags: ['safety', 'high-risk'], risk: 'high' }
  ],

  /* Audit Log (Master System Rule: actor, action, target, time, before/after) */
  auditLogs: [
    { time: '2026-12-31 11:42', actor: 'admin@skillloop', action: 'flag.toggle', target: 'requests_kanban_pipeline', diff: 'false → true' },
    { time: '2026-12-30 18:15', actor: 'mod.ananya', action: 'report.review', target: 'INC-107', diff: 'Open → Reviewing' },
    { time: '2026-12-28 09:50', actor: 'admin@skillloop', action: 'user.suspend', target: 'U-1045 (Elena Rostova)', diff: 'Active → Suspended' },
    { time: '2026-12-26 15:08', actor: 'mod.ananya', action: 'category.update', target: 'Engineering & Code', diff: 'demand: Steady → High' }
  ],

  faqs: [
    { id: 'f1', q: 'Is SkillLoop completely free to use?', a: 'Yes. SkillLoop is built on peer-to-peer reciprocity—no tuition fees or hourly commissions. You share what you know and learn what you need.' },
    { id: 'f2', q: 'How is partner compatibility calculated?', a: 'We match your offered skills against a partner’s wanted skills (and vice versa), then weigh overlapping timezone availability and experience balance.' },
    { id: 'f3', q: 'What happens if a learning partner misses a session?', a: 'You can reschedule directly in the Calendar view or file a report for our moderation team so trust metrics stay accurate.' },
    { id: 'f4', q: 'Is this connected to a live backend right now?', a: 'This build is strictly the interactive frontend phase using separated demonstration data in demo-data.js, ready for Flask API integration.' }
  ],

  testimonials: [
    { id: 't1', quote: 'I swapped 8 hours of Figma design-system critiques for Python Flask mentoring. Within a month I wired up my first REST API.', author: 'Aarav Mehta', role: 'Product Designer', initials: 'AM' },
    { id: 't2', quote: 'Teaching SQL query plans to a frontend engineer sharpened my own explanations. Easily the most consistent learning habit I have built.', author: 'Lucas Vance', role: 'Data Scientist', initials: 'LV' },
    { id: 't3', quote: 'Having a Kanban request pipeline, calendar, and partner facts rail makes exchanges feel structured—never like random DMs.', author: 'Sofia Alvarez', role: 'Content Strategist', initials: 'SA' }
  ]
};
