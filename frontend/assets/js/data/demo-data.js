/**
 * SkillLoop Frontend Seed Data
 * Separated from UI logic so it can be swapped directly with Flask REST API calls.
 */
window.SkillLoopData = {
  currentUser: {
    id: 'usr_101',
    name: 'Karthik Subramanian',
    handle: '@karthik.sub',
    initials: 'KS',
    photo: 'assets/img/avatar-karthik.jpg',
    tint: 1,
    email: 'karthik.sub@example.org',
    role: 'UI Designer · Frontend Mentor',
    location: 'Chennai, India',
    timezone: 'IST (UTC+5:30)',
    availability: 'Weeknights after 8 PM & Saturdays',
    languages: ['Tamil', 'English'],
    bio: 'Working on web apps and small-business dashboards for the past 5 years. Happy to review Figma layouts or clean up messy CSS in return for hands-on Python and SQL help.',
    education: 'B.E. Computer Science, Anna University',
    experience: '5 years — Senior UI Designer at a B2B SaaS team',
    interests: ['Design Systems', 'Python', 'SQL', 'Street Photography'],
    profileCompletion: 85,
    reputationPoints: 640,
    rating: 4.7,
    reviewCount: 19,
    sessionsCompleted: 23,
    responseTime: '~3 hrs',
    skillsOffered: [
      { id: 'sk_1', name: 'Figma & Component Libraries', category: 'Design', level: 'Expert', proficiency: 92, sessions: 14 },
      { id: 'sk_2', name: 'HTML5 / CSS3 Responsive Layouts', category: 'Engineering', level: 'Advanced', proficiency: 84, sessions: 9 },
      { id: 'sk_3', name: 'Usability Testing & Wireframing', category: 'Design', level: 'Advanced', proficiency: 79, sessions: 6 }
    ],
    skillsWanted: [
      { id: 'sk_4', name: 'Python & Flask Basics', category: 'Engineering', level: 'Beginner', progress: 60, partner: 'Divya Natarajan' },
      { id: 'sk_5', name: 'SQL Joins & Query Tuning', category: 'Data', level: 'Intermediate', progress: 40, partner: 'Arjun Nair' }
    ]
  },

  categories: [
    { id: 'cat_1', name: 'Engineering', label: 'Engineering & Code', count: 54, mentors: 21, learners: 47, demand: 'High', icon: 'bi-code-slash', description: 'Python, Flask, JavaScript, Git, testing, and API debugging.' },
    { id: 'cat_2', name: 'Design', label: 'Design & Creative', count: 39, mentors: 18, learners: 31, demand: 'High', icon: 'bi-palette', description: 'Figma, responsive grids, UX writing, and accessibility checks.' },
    { id: 'cat_3', name: 'Data', label: 'Data & Analytics', count: 28, mentors: 11, learners: 25, demand: 'Rising', icon: 'bi-bar-chart', description: 'SQL, Excel pivot tables, Pandas, and dashboard reporting.' },
    { id: 'cat_4', name: 'Languages', label: 'Languages & Writing', count: 34, mentors: 16, learners: 29, demand: 'Steady', icon: 'bi-translate', description: 'Casual speaking practice, résumé editing, and technical docs.' },
    { id: 'cat_5', name: 'Product', label: 'Product & Business', count: 19, mentors: 9, learners: 15, demand: 'Steady', icon: 'bi-briefcase', description: 'User interviews, roadmapping, pricing tests, and pitch decks.' },
    { id: 'cat_6', name: 'Audio', label: 'Music & Audio', count: 12, mentors: 5, learners: 9, demand: 'Niche', icon: 'bi-music-note-beamed', description: 'Podcast cleanup, Audacity/Reaper basics, and guitar chords.' }
  ],

  skillsCatalog: [
    { id: 'SKL-01', name: 'Python & Flask Basics', category: 'Engineering', mentors: 9, learners: 23, demand: 'High', status: 'Active' },
    { id: 'SKL-02', name: 'JavaScript ES6+ & DOM', category: 'Engineering', mentors: 11, learners: 19, demand: 'High', status: 'Active' },
    { id: 'SKL-03', name: 'Git & Pull Request Basics', category: 'Engineering', mentors: 7, learners: 16, demand: 'Steady', status: 'Active' },
    { id: 'SKL-04', name: 'Figma & Component Libraries', category: 'Design', mentors: 10, learners: 21, demand: 'High', status: 'Active' },
    { id: 'SKL-05', name: 'Usability Testing & Wireframing', category: 'Design', mentors: 6, learners: 12, demand: 'Rising', status: 'Active' },
    { id: 'SKL-06', name: 'Accessibility (WCAG AA)', category: 'Design', mentors: 4, learners: 11, demand: 'Rising', status: 'Active' },
    { id: 'SKL-07', name: 'SQL Joins & Query Tuning', category: 'Data', mentors: 6, learners: 18, demand: 'High', status: 'Active' },
    { id: 'SKL-08', name: 'Pandas & CSV Cleanup', category: 'Data', mentors: 5, learners: 13, demand: 'Rising', status: 'Active' },
    { id: 'SKL-09', name: 'Spanish Conversation', category: 'Languages', mentors: 8, learners: 15, demand: 'Steady', status: 'Active' },
    { id: 'SKL-10', name: 'UX Copy & Microcopy', category: 'Languages', mentors: 5, learners: 9, demand: 'Steady', status: 'Active' },
    { id: 'SKL-11', name: 'Customer Interview Scripts', category: 'Product', mentors: 4, learners: 8, demand: 'Steady', status: 'Active' },
    { id: 'SKL-12', name: 'Podcast Noise Cleanup', category: 'Audio', mentors: 3, learners: 6, demand: 'Niche', status: 'Review' }
  ],

  partners: [
    {
      id: 'usr_201', name: 'Divya Natarajan', initials: 'DN', photo: 'assets/img/avatar-meilin.jpg', tint: 2, title: 'Backend Engineer',
      location: 'Bengaluru, India', timezone: 'SGT (UTC+8)', category: 'Engineering',
      availability: 'Weekends & Evenings', experience: '6 years', matchScore: 91,
      rating: 4.8, reviews: 17, sessionsDone: 21, responseTime: '~1 hr', status: 'Connected',
      teaches: ['Python & Flask Basics', 'PostgreSQL', 'REST APIs'],
      wants: ['Figma & Component Libraries', 'Usability Testing'],
      bio: 'I mostly write Python APIs for a logistics company. Trying to stop guessing margins and spacing whenever I build internal admin pages.'
    },
    {
      id: 'usr_202', name: 'Arjun Nair', initials: 'AN', photo: 'assets/img/avatar-graham.jpg', tint: 1, title: 'Data Analyst',
      location: 'Kochi, India', timezone: 'EST (UTC-5)', category: 'Data',
      availability: 'Weekday Mornings', experience: '4 years', matchScore: 86,
      rating: 4.6, reviews: 11, sessionsDone: 14, responseTime: '~4 hrs', status: 'Connected',
      teaches: ['SQL Joins & Query Tuning', 'Excel Pivot Tables', 'Pandas'],
      wants: ['HTML5 / CSS3 Responsive Layouts', 'Technical Writing'],
      bio: 'Spent the last four years digging through billing spreadsheets and Postgres exports. Want to build cleaner static report pages without relying on devs.'
    },
    {
      id: 'usr_203', name: 'Sneha Menon', initials: 'SM', photo: 'assets/img/avatar-ines.jpg', tint: 3, title: 'Content Designer',
      location: 'Chennai, India', timezone: 'CET (UTC+1)', category: 'Languages',
      availability: 'Flexible', experience: '3.5 years', matchScore: 83,
      rating: 4.9, reviews: 9, sessionsDone: 12, responseTime: '~2 hrs', status: 'Pending',
      teaches: ['Spanish Conversation', 'UX Copy & Microcopy'],
      wants: ['Figma & Component Libraries', 'Customer Interview Scripts'],
      bio: 'I write onboarding flows and help docs for an online bookstore. Practicing Figma auto-layout so I can edit mockups directly with designers.'
    },
    {
      id: 'usr_204', name: 'Praveen Kumar', initials: 'PK', tint: 1, title: 'Frontend Developer',
      location: 'Coimbatore, India', timezone: 'KST (UTC+9)', category: 'Engineering',
      availability: 'Weekends', experience: '3 years', matchScore: 78,
      rating: 4.5, reviews: 8, sessionsDone: 10, responseTime: '~6 hrs', status: 'Available',
      teaches: ['JavaScript ES6+ & DOM', 'Git & Pull Request Basics', 'Docker'],
      wants: ['Usability Testing & Wireframing', 'English Speaking'],
      bio: 'Recently moved from agency WordPress builds to vanilla JS apps. Looking for honest feedback on UX flows before shipping side projects.'
    },
    {
      id: 'usr_205', name: 'Ananya Krishnan', initials: 'AK', tint: 2, title: 'Accessibility Specialist',
      location: 'Coimbatore, India', timezone: 'IST (UTC+5:30)', category: 'Design',
      availability: 'Weekday Evenings', experience: '7 years', matchScore: 88,
      rating: 4.9, reviews: 14, sessionsDone: 19, responseTime: '~2 hrs', status: 'Available',
      teaches: ['Accessibility (WCAG AA)', 'Screen Reader Audits'],
      wants: ['SQL Joins & Query Tuning', 'Python & Flask Basics'],
      bio: 'Auditing web forms and keyboard navigation daily. Teaching screen-reader testing basics in exchange for beginner Python scripts.'
    },
    {
      id: 'usr_206', name: 'Deepak Iyer', initials: 'DI', tint: 3, title: 'Product Manager',
      location: 'Bengaluru, India', timezone: 'GMT (UTC+0)', category: 'Product',
      availability: 'Flexible', experience: '5 years', matchScore: 74,
      rating: 4.7, reviews: 7, sessionsDone: 9, responseTime: '~5 hrs', status: 'Available',
      teaches: ['Customer Interview Scripts', 'Roadmap Prioritization'],
      wants: ['HTML5 / CSS3 Responsive Layouts', 'SQL Joins & Query Tuning'],
      bio: 'Running weekly customer calls for an accounting app. Want to pull my own metrics instead of pinging analysts for every CSV.'
    },
    {
      id: 'usr_207', name: 'Kavitha Ramesh', initials: 'KR', tint: 4, title: 'Podcast Editor',
      location: 'Madurai, India', timezone: 'JST (UTC+9)', category: 'Audio',
      availability: 'Weekends', experience: '4 years', matchScore: 69,
      rating: 4.8, reviews: 6, sessionsDone: 8, responseTime: '~7 hrs', status: 'Available',
      teaches: ['Podcast Noise Cleanup', 'Reaper Editing Basics'],
      wants: ['Figma & Component Libraries', 'Spanish Conversation'],
      bio: 'Cutting two indie interview podcasts a week. Happy to help fix echo or mic hiss in return for cover-art layout advice.'
    },
    {
      id: 'usr_208', name: 'Sandeep Verma', initials: 'SV', tint: 2, title: 'BI Developer',
      location: 'Pune, India', timezone: 'IST (UTC+5:30)', category: 'Data',
      availability: 'Weekday Mornings', experience: '4 years', matchScore: 81,
      rating: 4.6, reviews: 10, sessionsDone: 13, responseTime: '~3 hrs', status: 'Available',
      teaches: ['SQL Joins & Query Tuning', 'PostgreSQL Views'],
      wants: ['Accessibility (WCAG AA)', 'Usability Testing'],
      bio: 'I spend half my week fixing slow dashboard queries. Looking to learn what actually makes charts readable for non-technical teams.'
    }
  ],

  requests: [
    { id: 'REQ-214', partner: 'Divya Natarajan', initials: 'DN', tint: 2, offer: 'Figma & Component Libraries', want: 'Python & Flask Basics', stage: 'pending', status: 'Pending', direction: 'received', date: '2h ago', sessions: 0, note: 'Could we do two 45-min swaps a week? I can share a small Flask form example and you can critique my admin screen.' },
    { id: 'REQ-213', partner: 'Ananya Krishnan', initials: 'AK', tint: 2, offer: 'HTML5 / CSS3 Responsive Layouts', want: 'Accessibility (WCAG AA)', stage: 'pending', status: 'Pending', direction: 'received', date: '6h ago', sessions: 0, note: 'Free Tuesday or Thursday evening IST to go through keyboard focus traps and ARIA roles on your forms.' },
    { id: 'REQ-212', partner: 'Sneha Menon', initials: 'SM', tint: 3, offer: 'Figma & Component Libraries', want: 'Spanish Conversation', stage: 'pending', status: 'Pending', direction: 'sent', date: '2d ago', sessions: 0, note: 'Hi Sneha, happy to walk through auto-layout variables for 30 min if you want to help me with basic Spanish intros.' },
    { id: 'REQ-211', partner: 'Arjun Nair', initials: 'AN', tint: 1, offer: 'HTML5 / CSS3 Responsive Layouts', want: 'SQL Joins & Query Tuning', stage: 'accepted', status: 'Accepted', direction: 'received', date: 'Yesterday', sessions: 1, note: 'Thursday 9 AM EST / 7:30 PM IST works for me. Bringing sample order tables.' },
    { id: 'REQ-210', partner: 'Sandeep Verma', initials: 'SV', tint: 2, offer: 'Usability Testing & Wireframing', want: 'SQL Joins & Query Tuning', stage: 'accepted', status: 'Accepted', direction: 'sent', date: '3d ago', sessions: 0, note: 'Booked for Saturday morning. Let us start with LEFT JOIN pitfalls.' },
    { id: 'REQ-209', partner: 'Divya Natarajan', initials: 'DN', tint: 2, offer: 'Spacing & Layout Critique', want: 'Flask Blueprints', stage: 'active', status: 'Active', direction: 'received', date: '1w ago', sessions: 3, note: 'Finished venv + routes + templates. Next up: validation and SQLite.' },
    { id: 'REQ-208', partner: 'Deepak Iyer', initials: 'DI', tint: 3, offer: 'HTML5 / CSS3 Responsive Layouts', want: 'Customer Interview Scripts', stage: 'active', status: 'Active', direction: 'sent', date: '2w ago', sessions: 2, note: 'Comparing my cold-outreach script vs his discovery call checklist.' },
    { id: 'REQ-207', partner: 'Praveen Kumar', initials: 'PK', tint: 1, offer: 'Usability Testing', want: 'Git & Pull Request Basics', stage: 'closed', status: 'Declined', direction: 'sent', date: 'Last week', sessions: 0, note: 'Tight sprint this month — suggested trying again in January.' },
    { id: 'REQ-206', partner: 'Kavitha Ramesh', initials: 'KR', tint: 4, offer: 'Figma & Component Libraries', want: 'Podcast Noise Cleanup', stage: 'closed', status: 'Completed', direction: 'received', date: '3w ago', sessions: 4, note: 'Wrapped all 4 sessions. Got my EQ preset working and redesigned her thumbnail template.' }
  ],

  sessions: [
    { id: 'SES-91', title: 'Flask Blueprints & Forms', partner: 'Divya Natarajan', initials: 'DN', day: 31, time: '20:00', duration: '60 min', status: 'Upcoming', type: 'Learning', notes: 'Walk through split routes and form error messages without page reload.' },
    { id: 'SES-92', title: 'Responsive Table & Card CSS', partner: 'Arjun Nair', initials: 'AN', day: 28, time: '19:30', duration: '45 min', status: 'Completed', type: 'Teaching', notes: 'Replaced overflowing report table with mobile cards.' },
    { id: 'SES-93', title: 'SQL Joins & GROUP BY', partner: 'Arjun Nair', initials: 'AN', day: 24, time: '19:30', duration: '60 min', status: 'Completed', type: 'Learning', notes: 'Practiced invoice rollups on a 10k-row CSV import.' },
    { id: 'SES-94', title: 'User Interview Script Prep', partner: 'Deepak Iyer', initials: 'DI', day: 22, time: '18:30', duration: '45 min', status: 'Completed', type: 'Learning', notes: 'Trimmed leading questions out of my onboarding survey.' },
    { id: 'SES-95', title: 'Keyboard Focus Audit', partner: 'Praveen Kumar', initials: 'PK', day: 18, time: '15:00', duration: '45 min', status: 'Cancelled', type: 'Teaching', notes: 'Moved to next week because of release freeze.' },
    { id: 'SES-96', title: 'Python venv & Project Layout', partner: 'Divya Natarajan', initials: 'DN', day: 14, time: '20:00', duration: '60 min', status: 'Completed', type: 'Learning', notes: 'Split config, static assets, and routes folder cleanly.' },
    { id: 'SES-97', title: 'Semantic HTML Pricing Page', partner: 'Deepak Iyer', initials: 'DI', day: 11, time: '18:30', duration: '45 min', status: 'Completed', type: 'Teaching', notes: 'Fixed heading order and button labels.' },
    { id: 'SES-98', title: 'Screen Reader Form Check', partner: 'Ananya Krishnan', initials: 'AK', day: 29, time: '20:30', duration: '45 min', status: 'Upcoming', type: 'Teaching', notes: 'Run NVDA across login and registration error states.' },
    { id: 'SES-99', title: 'Quick Q&A: Jinja2 Macros', partner: 'Divya Natarajan', initials: 'DN', day: 27, time: '20:00', duration: '30 min', status: 'Upcoming', type: 'Learning', notes: 'Reuse nav and flash banner templates.' }
  ],

  conversations: [
    {
      id: 'CONV-01', partner: 'Divya Natarajan', initials: 'DN', tint: 2, role: 'Backend Engineer',
      status: 'Active Swap', priority: 'Next: Today 8:00 PM', matchScore: 91,
      online: true, unread: 1, offering: 'Python & Flask Basics', wanting: 'Figma & Component Libraries',
      lastMsg: 'Pushed the sample routes folder — check branch starter-forms.', time: '10:42 AM',
      timeline: [
        { label: 'Request accepted', time: 'Dec 10, 09:12', done: true },
        { label: 'Session 1: venv & layout', time: 'Dec 14, 20:00', done: true },
        { label: 'Session 2: Blueprints & forms', time: 'Dec 31, 20:00', done: false }
      ],
      related: ['Routes Starter Notes', 'Button State Spec'],
      messages: [
        { id: 'm1', author: 'Divya Natarajan', initials: 'DN', sender: 'them', time: '10:30 AM', text: 'Hey Karthik, still good for 8 PM IST tonight? I trimmed the Flask sample down to two files so we can trace each request step by step.' },
        { id: 'm2', author: 'Karthik Subramanian', initials: 'KS', sender: 'me', time: '10:35 AM', text: 'Yes, works great. I also grouped your sidebar and filter bar components in Figma so we can tighten up the mobile view in the last 20 minutes.' },
        { id: 'm3', author: 'Divya Natarajan', initials: 'DN', sender: 'them', time: '10:42 AM', text: 'Pushed the sample routes folder — check branch starter-forms whenever you have a minute.' }
      ]
    },
    {
      id: 'CONV-02', partner: 'Arjun Nair', initials: 'AN', tint: 1, role: 'Data Analyst',
      status: 'Accepted', priority: 'Scheduled', matchScore: 86,
      online: false, unread: 0, offering: 'SQL Joins & Query Tuning', wanting: 'HTML5 / CSS3 Responsive Layouts',
      lastMsg: 'Sent the 10k-row CSV file for practice.', time: 'Yesterday',
      timeline: [
        { label: 'Request accepted', time: 'Dec 18, 14:20', done: true },
        { label: 'Session 1: SQL Joins', time: 'Dec 24, 19:30', done: true },
        { label: 'Session 2: CSS Grid', time: 'Jan 03, 19:30', done: false }
      ],
      related: ['Sample Orders CSV Notes'],
      messages: [
        { id: 'm4', author: 'Karthik Subramanian', initials: 'KS', sender: 'me', time: 'Yesterday', text: 'Thanks for walking through GROUP BY vs HAVING — stopped my double-counting bug immediately.' },
        { id: 'm5', author: 'Arjun Nair', initials: 'AN', sender: 'them', time: 'Yesterday', text: 'Glad that helped! Sent the 10k-row CSV file if you want extra practice before Saturday.' }
      ]
    },
    {
      id: 'CONV-03', partner: 'Ananya Krishnan', initials: 'AK', tint: 2, role: 'Accessibility Specialist',
      status: 'Pending', priority: 'Awaiting reply', matchScore: 88,
      online: true, unread: 0, offering: 'Accessibility (WCAG AA)', wanting: 'HTML5 / CSS3 Responsive Layouts',
      lastMsg: 'Happy to test your signup form with NVDA this week.', time: '2d ago',
      timeline: [
        { label: 'Request received', time: 'Dec 29, 11:05', done: true },
        { label: 'Pick a slot', time: 'Pending', done: false }
      ],
      related: ['Form Focus Checklist'],
      messages: [
        { id: 'm6', author: 'Ananya Krishnan', initials: 'AK', sender: 'them', time: '2d ago', text: 'Happy to test your signup form with NVDA this week and walk through aria-describedby errors.' }
      ]
    }
  ],

  learningTracks: [
    {
      id: 'trk_1',
      title: 'Python & Flask Basics',
      partner: 'Divya Natarajan',
      category: 'Engineering',
      progress: 60,
      modules: [
        { id: 'mod_1', title: '1. Virtual environments & folder layout', duration: '25 min', status: 'done', summary: 'Create a venv, pin requirements.txt, and separate static assets, templates, and routes cleanly.', checklist: ['Create isolated venv', 'Pin requirements.txt', 'Add .gitignore defaults'], notes: 'Finished Dec 14 with Divya.' },
        { id: 'mod_2', title: '2. Routes, query strings & status codes', duration: '45 min', status: 'done', summary: 'Wire GET/POST routes, handle missing records with 404, and keep URLs predictable.', checklist: ['Write GET/POST handlers', 'Use URL converters', 'Add custom 404 page'], notes: 'Tested with Postman.' },
        { id: 'mod_3', title: '3. App factory & Blueprints', duration: '60 min', status: 'done', summary: 'Split auth, dashboard, and admin pages into separate blueprints with shared Jinja layouts.', checklist: ['Set up create_app()', 'Register 3 blueprints', 'Extract base.html layout'], notes: 'Matches our frontend folder structure.' },
        { id: 'mod_4', title: '4. Form validation & CSRF checks', duration: '50 min', status: 'current', summary: 'Mirror frontend required/email/password rules server-side and return readable field errors.', checklist: ['Check required fields', 'Return inline errors', 'Enable CSRF token'], notes: 'Scheduled tonight at 8:00 PM IST.' },
        { id: 'mod_5', title: '5. SQLite/Postgres models with SQLAlchemy', duration: '60 min', status: 'upcoming', summary: 'Create tables for users, skills, swap requests, sessions, and reviews with proper foreign keys.', checklist: ['Define core models', 'Seed local database', 'Add lookup indexes'], notes: 'Planned for next weekend.' }
      ]
    },
    {
      id: 'trk_2',
      title: 'SQL Joins & Query Tuning',
      partner: 'Arjun Nair',
      category: 'Data',
      progress: 40,
      modules: [
        { id: 'dmod_1', title: '1. Keys & many-to-many skill tables', duration: '40 min', status: 'done', summary: 'Use a junction table cleanly instead of storing comma-separated skill strings.', checklist: ['Primary & foreign keys', 'Junction table design', 'Cascade delete check'], notes: 'Completed Dec 20.' },
        { id: 'dmod_2', title: '2. INNER vs LEFT JOIN & GROUP BY', duration: '60 min', status: 'done', summary: 'Avoid duplicate counts when combining user profiles with completed session logs.', checklist: ['LEFT vs INNER JOIN', 'GROUP BY + HAVING', 'COUNT(DISTINCT id)'], notes: 'Completed Dec 24.' },
        { id: 'dmod_3', title: '3. Reading EXPLAIN query plans', duration: '45 min', status: 'current', summary: 'Spot sequential scans on large tables and pick the right composite index order.', checklist: ['Run EXPLAIN ANALYZE', 'Compare seq vs index scan', 'Test pagination offset'], notes: 'Working through Arjun’s sample file.' },
        { id: 'dmod_4', title: '4. Weekly summary queries', duration: '50 min', status: 'upcoming', summary: 'Aggregate signups, accepted swaps, and cancellations by week.', checklist: ['DATE_TRUNC grouping', 'Completion ratio math'], notes: 'Upcoming.' },
        { id: 'dmod_5', title: '5. Backups & safe schema edits', duration: '35 min', status: 'upcoming', summary: 'Dump local snapshots before altering columns.', checklist: ['pg_dump rehearsal', 'Safe nullable migration'], notes: 'Upcoming.' }
      ]
    }
  ],

  notifications: [
    { id: 'not_1', type: 'request', title: 'Divya Natarajan sent a swap request', context: 'Figma & Component Libraries ↔ Python & Flask Basics', time: '2h ago', unread: true },
    { id: 'not_2', type: 'request', title: 'Ananya Krishnan requested an Accessibility swap', context: 'HTML5 / CSS3 Layouts ↔ WCAG AA Audits', time: '6h ago', unread: true },
    { id: 'not_3', type: 'session', title: 'Session reminder: Flask Blueprints & Forms at 20:00 IST', context: 'With Divya Natarajan · 60 min', time: '6h ago', unread: true },
    { id: 'not_4', type: 'message', title: 'Divya Natarajan pushed branch starter-forms', context: 'Direct message · Active Swap', time: 'Yesterday', unread: false },
    { id: 'not_5', type: 'achievement', title: 'Earned "Reliable Mentor" badge', context: 'Completed 10+ teaching sessions (+100 pts)', time: '3d ago', unread: false },
    { id: 'not_6', type: 'session', title: 'Arjun Nair marked SQL Joins completed', context: 'Leave a quick review for your partner', time: '6d ago', unread: false }
  ],

  communityGroups: [
    { id: 'all', name: 'All Discussions', count: 6, icon: 'bi-chat-square-text' },
    { id: 'design-code', name: 'Designers Learning Code', count: 2, icon: 'bi-braces' },
    { id: 'python-data', name: 'Python & SQL Study Group', count: 2, icon: 'bi-database' },
    { id: 'languages', name: 'Language Coffee Chats', count: 1, icon: 'bi-translate' },
    { id: 'meta', name: 'Swap Tips & Formats', count: 1, icon: 'bi-check2-square' }
  ],

  discussions: [
    { id: 'd1', group: 'meta', pinned: true, unread: true, title: 'What actually works in a 60-minute skill swap?', author: 'Divya Natarajan', initials: 'DN', time: '2h ago', replies: 2, tags: ['format', 'tips'], excerpt: 'We split 25 min teaching, 25 min practicing, and leave 10 min to write down next week’s homework. Way fewer awkward pauses.',
      comments: [
        { author: 'Arjun Nair', time: '1h ago', text: 'Adding a 10-minute wrap-up helped a lot. We stopped ending calls halfway through a query.' },
        { author: 'Ananya Krishnan', time: '42m ago', text: 'We also drop links in the chat 5 minutes before so nobody wastes time screen-sharing folders.' }
      ]
    },
    { id: 'd2', group: 'python-data', pinned: false, unread: true, title: 'Good weekend starter app to practice Flask blueprints + SQLite?', author: 'Karthik Subramanian', initials: 'KS', time: '5h ago', replies: 2, tags: ['flask', 'beginner'], excerpt: 'Finished routing basics — looking for something slightly more realistic than a plain to-do list.',
      comments: [
        { author: 'Divya Natarajan', time: '4h ago', text: 'Try a small expense tracker with separate auth, entries, and monthly summary blueprints.' },
        { author: 'Sandeep Verma', time: '2h ago', text: 'A book-lending log for friends is also great — easy many-to-many practice with SQLite.' }
      ]
    },
    { id: 'd3', group: 'design-code', pinned: false, unread: false, title: 'Using neutral gray canvas + dark primary buttons without looking flat', author: 'Ananya Krishnan', initials: 'AK', time: '1d ago', replies: 1, tags: ['css', 'ui'], excerpt: 'Switching cards to white with a 1px bevel off #f1f1f1 helped contrast way more than heavy drop shadows.',
      comments: [
        { author: 'Praveen Kumar', time: '20h ago', text: 'Agreed — keeping borders subtle and giving cards generous padding made the biggest difference.' }
      ]
    },
    { id: 'd4', group: 'languages', pinned: false, unread: false, title: 'Saturday 30-min Spanish/English intro calls (2 slots left)', author: 'Sneha Menon', initials: 'SM', time: '2d ago', replies: 1, tags: ['spanish', 'weekend'], excerpt: 'Reply with your timezone and current level — totally casual, no textbook needed.',
      comments: [
        { author: 'Deepak Iyer', time: '1d ago', text: 'Interested in the 10 AM IST slot — complete beginner in Spanish, happy to help with English.' }
      ]
    },
    { id: 'd5', group: 'python-data', pinned: false, unread: false, title: 'How adding one composite index fixed a 420ms table load', author: 'Sandeep Verma', initials: 'SV', time: '3d ago', replies: 1, tags: ['sql', 'perf'], excerpt: 'Quick before/after notes from filtering by (status, created_at) instead of indexing only status.',
      comments: [
        { author: 'Arjun Nair', time: '2d ago', text: 'Putting the equality column first saved us on a very similar orders report last month.' }
      ]
    },
    { id: 'd6', group: 'design-code', pinned: false, unread: false, title: 'Handling dense admin tables on phones under 768px', author: 'Praveen Kumar', initials: 'PK', time: '4d ago', replies: 1, tags: ['responsive', 'tables'], excerpt: 'Swapping to stacked summary rows beat horizontal scrolling in every quick test we ran.',
      comments: [
        { author: 'Karthik Subramanian', time: '3d ago', text: 'Stacked cards also make touch targets much easier to tap on smaller screens.' }
      ]
    }
  ],

  reviews: {
    received: [
      { id: 'rev_1', author: 'Divya Natarajan', initials: 'DN', rating: 5, skill: 'Figma & Component Libraries', date: 'Dec 20, 2026', comment: 'Helped me organize button variants and spacing in under an hour. Very easy to follow.' },
      { id: 'rev_2', author: 'Arjun Nair', initials: 'AN', rating: 5, skill: 'HTML5 / CSS3 Responsive Layouts', date: 'Dec 15, 2026', comment: 'Good practical CSS tricks — finally got my monthly report page looking decent on mobile.' },
      { id: 'rev_3', author: 'Kavitha Ramesh', initials: 'KR', rating: 5, skill: 'Figma & Component Libraries', date: 'Dec 04, 2026', comment: 'On time, patient, and sent the updated Figma thumbnail file right after the call.' },
      { id: 'rev_4', author: 'Deepak Iyer', initials: 'DI', rating: 4, skill: 'HTML5 / CSS3 Responsive Layouts', date: 'Nov 26, 2026', comment: 'Clear feedback on semantic tags; would have loved 10 extra minutes on grid areas.' }
    ],
    given: [
      { id: 'rev_5', author: 'Divya Natarajan', initials: 'DN', rating: 5, skill: 'Python & Flask Basics', date: 'Dec 22, 2026', comment: 'Explained blueprints and URL routing in plain language instead of skipping straight to jargon.' },
      { id: 'rev_6', author: 'Arjun Nair', initials: 'AN', rating: 4, skill: 'SQL Joins & Query Tuning', date: 'Dec 24, 2026', comment: 'Super helpful JOIN examples using real CSV data. Excited for the EXPLAIN plan session.' }
    ]
  },

  achievements: [
    { id: 'ach_1', title: 'Reliable Mentor', category: 'Teaching', desc: 'Complete 10+ confirmed teaching sessions', earned: true, date: 'Dec 29, 2026', points: 100, icon: 'bi-award' },
    { id: 'ach_2', title: 'Quick Reply', category: 'Reliability', desc: 'Respond to swap requests within 4 hours', earned: true, date: 'Dec 12, 2026', points: 60, icon: 'bi-lightning-charge' },
    { id: 'ach_3', title: 'Verified Email', category: 'Trust', desc: 'Confirm email and list 3+ skills', earned: true, date: 'Oct 18, 2026', points: 40, icon: 'bi-patch-check' },
    { id: 'ach_4', title: 'Consistent Streak', category: 'Quality', desc: 'Finish 5 scheduled swaps in a single month', earned: true, date: 'Dec 20, 2026', points: 120, icon: 'bi-star' },
    { id: 'ach_5', title: 'Cross-Discipline', category: 'Growth', desc: 'Complete 5 sessions across 3 categories', earned: false, progress: 60, points: 160, icon: 'bi-compass' },
    { id: 'ach_6', title: 'Helpful Writer', category: 'Community', desc: 'Share 3 practical notes in Discussions', earned: false, progress: 33, points: 160, icon: 'bi-book' }
  ],

  adminServices: [
    { name: 'auth-service', status: 'healthy', errRate: '0.0%', latency: '32ms', volume: '3.4k' },
    { name: 'partner-matcher', status: 'healthy', errRate: '0.2%', latency: '112ms', volume: '1.2k' },
    { name: 'messaging-relay', status: 'healthy', errRate: '0.0%', latency: '48ms', volume: '2.6k' },
    { name: 'session-scheduler', status: 'degraded', errRate: '1.4%', latency: '286ms', volume: '610' },
    { name: 'search-index', status: 'healthy', errRate: '0.0%', latency: '41ms', volume: '4.8k' },
    { name: 'email-notifier', status: 'healthy', errRate: '0.3%', latency: '164ms', volume: '980' }
  ],

  adminUsers: [
    { id: 'U-1042', name: 'Karthik Subramanian', email: 'karthik.sub@example.org', role: 'Mentor', skills: 5, exchanges: 14, rating: 4.7, status: 'Active', joined: '2026-10-12' },
    { id: 'U-1043', name: 'Divya Natarajan', email: 'divya.n@example.org', role: 'Mentor', skills: 4, exchanges: 19, rating: 4.8, status: 'Active', joined: '2026-09-03' },
    { id: 'U-1044', name: 'Arjun Nair', email: 'arjun.nair@example.org', role: 'Both', skills: 3, exchanges: 11, rating: 4.6, status: 'Active', joined: '2026-11-01' },
    { id: 'U-1045', name: 'Revathi Balan', email: 'revathi.b@example.org', role: 'Learner', skills: 2, exchanges: 1, rating: 3.1, status: 'Suspended', joined: '2026-12-08' },
    { id: 'U-1046', name: 'Manoj Kulkarni', email: 'manoj.k@example.org', role: 'Both', skills: 6, exchanges: 8, rating: 3.6, status: 'Reported', joined: '2026-10-21' },
    { id: 'U-1047', name: 'Sneha Menon', email: 'sneha.m@example.org', role: 'Mentor', skills: 4, exchanges: 12, rating: 4.9, status: 'Active', joined: '2026-09-17' },
    { id: 'U-1048', name: 'Praveen Kumar', email: 'praveen.k@example.org', role: 'Both', skills: 5, exchanges: 10, rating: 4.5, status: 'Active', joined: '2026-11-11' },
    { id: 'U-1049', name: 'Ananya Krishnan', email: 'ananya.k@example.org', role: 'Mentor', skills: 7, exchanges: 19, rating: 4.9, status: 'Active', joined: '2026-08-29' },
    { id: 'U-1050', name: 'Deepak Iyer', email: 'deepak.iyer@example.org', role: 'Both', skills: 3, exchanges: 9, rating: 4.7, status: 'Active', joined: '2026-10-05' },
    { id: 'U-1051', name: 'Kavitha Ramesh', email: 'kavitha.r@example.org', role: 'Mentor', skills: 4, exchanges: 8, rating: 4.8, status: 'Active', joined: '2026-11-24' },
    { id: 'U-1052', name: 'Sandeep Verma', email: 'sandeep.v@example.org', role: 'Both', skills: 5, exchanges: 13, rating: 4.6, status: 'Active', joined: '2026-09-30' },
    { id: 'U-1053', name: 'Harishankar R.', email: 'hari.r@example.org', role: 'Learner', skills: 2, exchanges: 2, rating: 3.9, status: 'Reported', joined: '2026-12-19' }
  ],

  adminReports: [
    { id: 'INC-108', severity: 'P0', status: 'Open', title: 'Missed two confirmed sessions without reply', target: 'Manoj Kulkarni', targetId: 'U-1046', reporter: 'Sneha Menon', region: 'IN', category: 'reliability', count: 3, lastEvent: '2h ago', details: 'No-show on Dec 27 and Dec 29 swaps after confirming both calendar invites.' },
    { id: 'INC-107', severity: 'P1', status: 'Reviewing', title: 'Sent paid coaching link in direct message', target: 'Harishankar R.', targetId: 'U-1053', reporter: 'Ananya Krishnan', region: 'IN', category: 'spam', count: 2, lastEvent: '6h ago', details: 'Shared external payment link immediately after swap request was declined.' },
    { id: 'INC-106', severity: 'P1', status: 'Open', title: 'Listed skill level does not match intro call', target: 'Manoj Kulkarni', targetId: 'U-1046', reporter: 'Praveen Kumar', region: 'IN', category: 'trust', count: 1, lastEvent: '1d ago', details: 'Marked PostgreSQL as Expert on profile, requested basic SELECT help during call.' },
    { id: 'INC-105', severity: 'P0', status: 'Resolved', title: 'Repeated promo links sent across 4 chats', target: 'Revathi Balan', targetId: 'U-1045', reporter: 'Praveen Kumar', region: 'EU', category: 'spam', count: 4, lastEvent: '3d ago', details: 'Account suspended after confirming unsolicited course links.' },
    { id: 'INC-104', severity: 'P2', status: 'Dismissed', title: 'EST vs GMT timezone mix-up', target: 'Arjun Nair', targetId: 'U-1044', reporter: 'Deepak Iyer', region: 'NA', category: 'scheduling', count: 1, lastEvent: '5d ago', details: 'Both members rescheduled and confirmed the mix-up was accidental.' }
  ],

  featureFlags: [
    { id: 'ff_reg', name: 'open_user_registration', desc: 'Allow new members to sign up without an invite code.', enabled: true, tags: ['core', 'growth'], risk: 'low' },
    { id: 'ff_verify', name: 'require_email_verification', desc: 'Hold outbound swap requests until email address is confirmed.', enabled: true, tags: ['safety', 'auth'], risk: 'high' },
    { id: 'ff_kanban', name: 'requests_kanban_pipeline', desc: 'Show Kanban board toggle alongside List view on Exchange Requests.', enabled: true, tags: ['ux', 'beta'], risk: 'low' },
    { id: 'ff_cal', name: 'calendar_ics_export', desc: 'Let members download confirmed sessions as .ics calendar files.', enabled: false, tags: ['beta', 'sessions'], risk: 'low' },
    { id: 'ff_auto_mod', name: 'dm_spam_link_filter', desc: 'Flag direct messages containing checkout or payment links.', enabled: true, tags: ['safety', 'high-risk'], risk: 'high' }
  ],

  auditLogs: [
    { time: '2026-12-31 11:42', actor: 'ananya.mod', action: 'flag.toggle', target: 'requests_kanban_pipeline', diff: 'false → true' },
    { time: '2026-12-30 18:15', actor: 'ananya.mod', action: 'report.review', target: 'INC-107', diff: 'Open → Reviewing' },
    { time: '2026-12-28 09:50', actor: 'karthik.admin', action: 'user.suspend', target: 'U-1045 (Revathi Balan)', diff: 'Active → Suspended' },
    { time: '2026-12-26 15:08', actor: 'ananya.mod', action: 'category.update', target: 'Engineering & Code', diff: 'demand: Steady → High' }
  ],

  faqs: [
    { id: 'f1', q: 'Is SkillLoop free to use?', a: 'Yes. Members trade time and practical knowledge directly — no course subscriptions, hourly rates, or platform cuts.' },
    { id: 'f2', q: 'How are partner match scores computed?', a: 'Scores weigh two-way overlap between what you teach and what someone else wants to learn, plus shared weekly hours and experience balance.' },
    { id: 'f3', q: 'What happens if a partner skips a session?', a: 'You can reschedule from the Sessions calendar or file a quick reliability report so community ratings stay honest.' },
    { id: 'f4', q: 'Do I have to be an expert to join?', a: 'Not at all. Plenty of learners trade beginner-friendly skills like Excel cleanup, résumé editing, or conversational language practice.' }
  ],

  testimonials: [
    { id: 't1', quote: 'I spent four Saturdays reviewing Divya’s Figma layouts and got my first working Flask app deployed right after.', author: 'Karthik Subramanian', role: 'UI Designer', initials: 'KS' },
    { id: 't2', quote: 'Explaining SQL joins out loud forced me to catch habits I never questioned. Plus my portfolio finally works on phones.', author: 'Arjun Nair', role: 'Data Analyst', initials: 'AN' },
    { id: 't3', quote: 'Having the swap status and next call pinned beside the chat keeps things organized — no digging back through ten emails.', author: 'Sneha Menon', role: 'Content Designer', initials: 'SM' }
  ]
};
