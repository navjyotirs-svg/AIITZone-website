import { ServicePageData } from "./serviceTypes";

export const industrySoftwareServices: ServicePageData[] = [
  {
    id: "hotel-management-software",
    slug: "hotel-management-software",
    category: "Industry Software",
    title: "Hotel Management Software Company",
    eyebrow: "Hotel Management Software",
    heroHeadline:
      "Run reservations, rooms, guests, billing and hotel operations from one connected platform",
    heroDescription:
      "We build hotel management software that connects front desk, reservations, housekeeping, billing, restaurants, and management reporting so every department works from the same live room and guest data.",
    primaryCTA: "Request a Hotel Software Demo",
    secondaryCTA: "Book a Strategy Call",
    heroImage: "/images/hotel-management-software-premium.webp",
    heroImageAlt: "Hotel front desk manager using reservation and room management software",
    overviewTitle: "One platform for the entire hotel stay cycle",
    overviewDescription: [
      "Hotels that manage reservations, room status, guest details, and billing across separate registers create double entries, overbooked rooms, and slow check-in during peak hours.",
      "Our hotel management system unifies the booking engine, front desk, housekeeping, restaurant, inventory, and reporting into one connected platform, giving your staff real-time room status and your management an accurate view of occupancy, revenue, and guest preferences."
    ],
    problems: [
      { title: "Double bookings", description: "Manual registers and phone bookings cause room conflicts and guest dissatisfaction.", iconName: "CalendarOff" },
      { title: "Slow check-in", description: "Front desk staff re-enter guest details and payment information repeatedly.", iconName: "Clock" },
      { title: "Hidden revenue gaps", description: "Room service, laundry, and restaurant charges are missed on the final bill.", iconName: "AlertTriangle" }
    ],
    capabilities: [
      { title: "Reservation Management", description: "Manage direct, OTA, corporate, and group bookings with rate plans and channel sync.", iconName: "Calendar" },
      { title: "Front Desk", description: "Fast check-in and check-out with guest ID capture, room keys, and deposit handling.", iconName: "UserCheck" },
      { title: "Room Inventory", description: "Live room availability, status boards, rate rules, and housekeeping-ready rooms.", iconName: "Grid" },
      { title: "Housekeeping", description: "Assign room cleaning tasks, track status changes, and flag maintenance issues.", iconName: "Settings" },
      { title: "Billing and Payments", description: "Consolidate stay, dining, and extra charges with tax invoices and payment capture.", iconName: "CreditCard" },
      { title: "Guest CRM", description: "Maintain guest profiles, stay history, preferences, and targeted follow-up campaigns.", iconName: "Users" },
      { title: "Restaurant and Room Service", description: "Send food and beverage orders to the kitchen and post charges to the guest folio.", iconName: "Utensils" },
      { title: "Management Reports", description: "Occupancy, ADR, revenue, and department reports for daily and monthly reviews.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "Accurate Occupancy", description: "Real-time room status prevents overbooking and improves allocation decisions.", iconName: "CheckCircle" },
      { title: "Faster Front Desk", description: "Pre-filled guest records and quick billing shorten check-in and check-out times.", iconName: "Zap" },
      { title: "Complete Revenue Capture", description: "Every dining, room service, and extra charge lands on the correct folio.", iconName: "TrendingUp" }
    ],
    useCases: [
      {
        title: "Independent Hotel and Restaurant",
        problem: "Reception and restaurant teams used separate billing systems, causing folio errors at checkout.",
        solution: "A unified property platform where restaurant orders post directly to guest folios and cash accounts.",
        benefit: "Checkout disputes dropped and staff stopped re-entering guest details across systems."
      },
      {
        title: "Corporate Accommodation Block",
        problem: "Long-stay corporate bookings needed stable room allocation and consolidated monthly billing.",
        solution: "Corporate rate plans, block reservations, and consolidated invoicing for company accounts.",
        benefit: "Monthly settlement time was reduced and room availability became predictable."
      }
    ],
    process: [
      { step: 1, title: "Property Audit", description: "Mapping room types, rates, departments, and front-desk workflows." },
      { step: 2, title: "System Blueprint", description: "Structuring reservations, folio logic, housekeeping, and reporting rules." },
      { step: 3, title: "Module Build", description: "Coding front desk, billing, housekeeping, restaurant, and reports modules." },
      { step: 4, title: "Channel Integration", description: "Connecting payment gateways, OTA channel feeds, SMS, and WhatsApp alerts." },
      { step: 5, title: "Staff Training and Launch", description: "Training reception and housekeeping teams and going live with support." }
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Payment Gateways", "SMS / WhatsApp API", "AWS Cloud"],
    deliverables: ["Property setup guide", "Room and rate configuration", "Folio and billing rules", "Staff role access", "Management report templates"],
    industries: ["Hotel", "Hospitality", "Resorts", "Guest Houses", "Corporate Accommodation"],
    FAQs: [
      { question: "Can the hotel system manage multiple properties?", answer: "Yes. Multi-property setups are supported with separate room inventories and consolidated management reports." },
      { question: "Does it integrate with online travel agencies?", answer: "We build channel integrations that keep room availability and reservations in sync with supported booking channels." },
      { question: "Can room service orders be billed to the room?", answer: "Yes. Restaurant and room service orders post directly to the guest folio for accurate checkout." }
    ],
    relatedServiceSlugs: ["restaurant-software", "crm-development", "billing-pos-software"]
  },
  {
    id: "school-erp",
    slug: "school-erp",
    category: "Industry Software",
    title: "School ERP Software Company",
    eyebrow: "School ERP",
    heroHeadline:
      "Manage students, academics, attendance, fees and communication through one secure school platform",
    heroDescription:
      "We build school ERP software that connects admissions, attendance, timetable, examinations, fees, transport, library, and parent communication in a single secure platform for school staff, teachers, students, and parents.",
    primaryCTA: "Discuss Your School ERP Requirements",
    secondaryCTA: "Book a School ERP Demo",
    heroImage: "/images/school-erp-premium.webp",
    heroImageAlt: "School administration team reviewing student attendance and academic dashboards",
    overviewTitle: "A connected platform for school administration",
    overviewDescription: [
      "Schools that manage admissions, attendance, fees, homework, and parent communication through separate registers create slow fee desks, lost records, and weak parent engagement.",
      "Our school ERP centralizes the full student lifecycle. Administration, teachers, students, parents, accounts staff, and management each get role-based dashboards with the exact information they need to run the school day efficiently."
    ],
    problems: [
      { title: "Manual fee tracking", description: "Fee collection, receipts, and dues are tracked on paper or spreadsheets.", iconName: "Calculator" },
      { title: "Scattered student records", description: "Student data lives across admission files, registers, and staff laptops.", iconName: "Shuffle" },
      { title: "Weak parent communication", description: "Notices, attendance, and results reach parents late or not at all.", iconName: "MessageSquare" }
    ],
    capabilities: [
      { title: "Admission", description: "Enquiry capture, application forms, document tracking, and admission approvals.", iconName: "FileText" },
      { title: "Student Information", description: "Digital student profiles with academics, medical notes, and contact records.", iconName: "User" },
      { title: "Attendance", description: "Daily class, staff, and bus attendance with instant reports and parent alerts.", iconName: "UserCheck" },
      { title: "Timetable", description: "Class schedules, teacher allocation, and period-wise subject planning.", iconName: "Calendar" },
      { title: "Examination", description: "Exam scheduling, marks entry, report cards, and result analysis.", iconName: "FileSpreadsheet" },
      { title: "Fees", description: "Fee structures, receipts, dues tracking, instalments, and payment gateway support.", iconName: "CreditCard" },
      { title: "Homework", description: "Assign, share, and track homework and assignments with submission dates.", iconName: "BookOpen" },
      { title: "Parent Communication", description: "App and SMS updates for attendance, notices, fees, and academic progress.", iconName: "MessageSquare" },
      { title: "Transport", description: "Route planning, bus tracking, stop management, and transport fee billing.", iconName: "Truck" },
      { title: "Library", description: "Book catalogue, issue and return tracking, and overdue reminders.", iconName: "Layers" },
      { title: "Staff Management", description: "Teacher profiles, leave, payroll handoff data, and role-based access.", iconName: "Briefcase" },
      { title: "Reports", description: "Academic, fee, attendance, and management reports for leadership review.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "Same-Day Fee Reports", description: "Fee collections and dues are visible instantly to accounts and management.", iconName: "Zap" },
      { title: "Engaged Parents", description: "Attendance, results, and notices reach parents automatically.", iconName: "Users" },
      { title: "Secure Role Access", description: "Students, parents, teachers, and staff see only the data they should.", iconName: "ShieldCheck" }
    ],
    useCases: [
      {
        title: "K-12 School Fee Office",
        problem: "Fee receipts were manual, making monthly reconciliation slow and error-prone.",
        solution: "A digital fee module with instalments, receipts, and payment gateway collections.",
        benefit: "Fee reporting became same-day and collections were reconciled automatically."
      },
      {
        title: "Parent Notices and Attendance",
        problem: "Parents learned about absences and notices only when they visited the school.",
        solution: "Automatic app and SMS notifications linked to attendance and notice publishing.",
        benefit: "Parent engagement improved and the front office handled fewer calls."
      }
    ],
    process: [
      { step: 1, title: "School Workflow Audit", description: "Reviewing admissions, fee, timetable, and reporting processes." },
      { step: 2, title: "Module Configuration", description: "Mapping classes, subjects, fee structures, and user roles." },
      { step: 3, title: "System Build", description: "Developing academic, fee, attendance, and communication modules." },
      { step: 4, title: "Data Migration", description: "Importing student, staff, fee, and academic records from existing files." },
      { step: 5, title: "Staff Training and Launch", description: "Training administrators and teachers and supporting the live rollout." }
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "SMS / WhatsApp API", "Payment Gateway", "Role-based Access Control"],
    deliverables: ["School setup guide", "Fee structure configuration", "Student data import", "User training sessions", "Parent app or portal setup"],
    industries: ["School", "Education", "Nursery", "K-12", "Coaching Institutes"],
    FAQs: [
      { question: "Can parents see their child's attendance?", answer: "Yes. Parents receive role-based portal or app access to attendance, results, notices, and fee records." },
      { question: "Can the ERP handle multiple branches?", answer: "Multi-branch schools are supported with independent academic settings and consolidated management reporting." },
      { question: "Is student data stored securely?", answer: "We implement role-based access control, encrypted storage, and audit logs so sensitive student data is protected." }
    ],
    relatedServiceSlugs: ["college-erp", "custom-software-development", "mobile-app-development"]
  },
  {
    id: "college-erp",
    slug: "college-erp",
    category: "Industry Software",
    title: "College ERP Software Company",
    eyebrow: "College ERP",
    heroHeadline:
      "Digitize admissions, academics, examinations, fees and campus operations for modern colleges",
    heroDescription:
      "We build college ERP software that streamlines online admissions, department workflows, examinations, internal assessment, fees, library, placement, and faculty management for undergraduate and postgraduate colleges.",
    primaryCTA: "Request a College ERP Consultation",
    secondaryCTA: "Book a College ERP Demo",
    heroImage: "/images/college-erp-premium.webp",
    heroImageAlt: "College staff managing admissions, examinations, and student information on a modern dashboard",
    overviewTitle: "Digital campus operations for modern colleges",
    overviewDescription: [
      "Colleges juggle admission season spikes, department paperwork, examination cycles, fee collection, and placement drives with disconnected tools and manual registers.",
      "Our college ERP connects the full student journey from online admission to placement. Departments, faculty, accounts, examination cell, library, and placement office coordinate through one system with clear role-based dashboards."
    ],
    problems: [
      { title: "Admission season overload", description: "Application processing and document checks crowd the admission office.", iconName: "AlertCircle" },
      { title: "Examination chaos", description: "Mark entry, results, and revaluation tracking are spread across spreadsheets.", iconName: "FileX" },
      { title: "Disconnected departments", description: "Accounts, examination, and placement teams work from separate records.", iconName: "Shuffle" }
    ],
    capabilities: [
      { title: "Online Admission", description: "Application portals, document upload, fee payment, and merit list generation.", iconName: "FileText" },
      { title: "Student Lifecycle", description: "Digital records from enrolment through course completion and alumni status.", iconName: "UserCheck" },
      { title: "Departments", description: "Department-wise student, course, and staff management with clear reporting lines.", iconName: "Building" },
      { title: "Courses and Subjects", description: "Program, semester, subject, and credit structure configuration.", iconName: "BookOpen" },
      { title: "Attendance", description: "Class and practical attendance entry with consolidated reporting.", iconName: "Calendar" },
      { title: "Internal Assessment", description: "Continuous evaluation entry, approvals, and grade calculations.", iconName: "FileSpreadsheet" },
      { title: "Examination", description: "Exam scheduling, hall tickets, marks entry, results, and revaluation workflow.", iconName: "FileText" },
      { title: "Fees", description: "Course-wise fee structures, instalments, receipts, and dues tracking.", iconName: "CreditCard" },
      { title: "Library", description: "Catalogue, circulation, fine tracking, and overdue notifications.", iconName: "Layers" },
      { title: "Placement", description: "Student profiles, company drives, shortlists, and placement records.", iconName: "Briefcase" },
      { title: "Faculty Management", description: "Faculty profiles, workload, leave, and performance records.", iconName: "Users" },
      { title: "Reports", description: "Enrolment, result, fee, and department reports for leadership.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "Faster Admissions", description: "Online applications and merit lists reduce admission office workload.", iconName: "Zap" },
      { title: "Accurate Results", description: "Marks, grading, and revaluation flow through one audit-friendly system.", iconName: "CheckCircle" },
      { title: "Coordinated Departments", description: "Accounts, examination, and placement work from the same student data.", iconName: "Users" }
    ],
    useCases: [
      {
        title: "Undergraduate College Admission Cycle",
        problem: "Thousands of applications required manual sorting and duplicate fee verification.",
        solution: "An online admission portal with document checks, merit lists, and fee collection.",
        benefit: "Admission processing time dropped and fee reconciliation became accurate."
      },
      {
        title: "Semester Examination and Results",
        problem: "Mark sheets were compiled across spreadsheets, delaying result publishing.",
        solution: "A structured marks entry and result workflow with approvals and revaluation tracking.",
        benefit: "Results were published faster with fewer manual errors."
      }
    ],
    process: [
      { step: 1, title: "College Process Audit", description: "Mapping admission, examination, fee, and department workflows." },
      { step: 2, title: "Academic Structure Setup", description: "Configuring programs, semesters, subjects, and credit rules." },
      { step: 3, title: "Module Development", description: "Building admission, academics, examination, fees, and library modules." },
      { step: 4, title: "Integration and Testing", description: "Connecting payment gateways, SMS/WhatsApp, and validating workflows." },
      { step: 5, title: "Campus Training and Launch", description: "Training departments and going live across campus roles." }
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Payment Gateway", "SMS / WhatsApp API", "Role-based Access Control"],
    deliverables: ["College setup guide", "Academic structure configuration", "Admission portal setup", "Examination workflow guide", "Department training sessions"],
    industries: ["College", "Education", "Universities", "Institutes", "Coaching Centers"],
    FAQs: [
      { question: "Can the ERP manage different departments separately?", answer: "Yes. Each department manages its own students, courses, faculty, and examinations with centralized reporting for leadership." },
      { question: "Does it support online fee payment?", answer: "Yes. Fee structures and instalments can be collected through supported payment gateways with automatic receipts." },
      { question: "Can placement drives be managed in the system?", answer: "Yes. Student profiles, company drives, shortlists, and placement records are supported in the placement module." }
    ],
    relatedServiceSlugs: ["school-erp", "university-erp", "custom-software-development"]
  },
  {
    id: "university-erp",
    slug: "university-erp",
    category: "Industry Software",
    title: "University ERP Software Company",
    eyebrow: "University ERP",
    heroHeadline:
      "Unify multi-campus academics, administration, finance and student services through a scalable university ERP",
    heroDescription:
      "We build university ERP software that unifies multi-campus academics, admissions, examinations, research, finance, hostels, and student and faculty portals into one scalable administrative platform with accreditation-ready reporting.",
    primaryCTA: "Plan Your University ERP",
    secondaryCTA: "Book a University ERP Demo",
    heroImage: "/images/university-erp-premium.webp",
    heroImageAlt: "University administrative team using multi-campus analytics and academic management software",
    overviewTitle: "Scalable administration for multi-campus universities",
    overviewDescription: [
      "Universities operate across campuses, departments, and affiliated colleges with separate academic, finance, and examination systems that make consolidated governance slow and error-prone.",
      "Our university ERP provides a unified platform for admissions, credit and semester academic structures, examinations, research, finance, hostels, libraries, and student and faculty portals, with analytics and accreditation reporting across the entire institution."
    ],
    problems: [
      { title: "Multi-campus fragmentation", description: "Each campus maintains separate student and finance records.", iconName: "Building" },
      { title: "Complex credit systems", description: "Semester, credit, and course structure rules are hard to enforce manually.", iconName: "AlertCircle" },
      { title: "Accreditation data gaps", description: "Compiling accreditation evidence requires weeks of manual data collection.", iconName: "FileX" }
    ],
    capabilities: [
      { title: "Multi-campus Management", description: "Central academic and finance policies with campus-level operations.", iconName: "Building" },
      { title: "Admissions", description: "Centralized and campus-level application, merit, and enrolment workflows.", iconName: "FileText" },
      { title: "Academic Structure", description: "Programs, departments, schools, courses, and credit architecture.", iconName: "BookOpen" },
      { title: "Credit and Semester System", description: "Credit accumulation, grade-point rules, and semester progression.", iconName: "CheckSquare" },
      { title: "Examination", description: "Central examination scheduling, marks, results, and revaluation.", iconName: "FileSpreadsheet" },
      { title: "Research Management", description: "Research projects, publications, grants, and faculty profiles.", iconName: "Award" },
      { title: "Finance", description: "Budgeting, fee management, receivables, and financial reporting.", iconName: "CreditCard" },
      { title: "Hostel", description: "Hostel allotment, occupancy, fees, and maintenance tracking.", iconName: "BedDouble" },
      { title: "Library", description: "Central and departmental catalogue, circulation, and digital resources.", iconName: "Layers" },
      { title: "Student Portal", description: "Self-service for results, fees, courses, and academic records.", iconName: "User" },
      { title: "Faculty Portal", description: "Faculty self-service for workload, results entry, and profile data.", iconName: "Users" },
      { title: "Accreditation Reports", description: "Structured data exports and dashboards for accreditation reviews.", iconName: "FileText" },
      { title: "Analytics", description: "Enrolment, performance, finance, and research analytics across campuses.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "Unified Governance", description: "Policies and records are consistent across every campus and department.", iconName: "ShieldCheck" },
      { title: "Accreditation Ready", description: "Consolidated, structured data supports accreditation and audit preparation.", iconName: "CheckCircle" },
      { title: "Self-service Portals", description: "Students and faculty handle routine requests without administrative back-and-forth.", iconName: "Zap" }
    ],
    useCases: [
      {
        title: "Multi-campus University Consolidation",
        problem: "Campuses maintained separate academic and finance systems, blocking consolidated reporting.",
        solution: "A central university ERP with campus-level operations and institution-wide analytics.",
        benefit: "Leadership gained a single view of enrolment, results, and finances across all campuses."
      },
      {
        title: "Accreditation Data Preparation",
        problem: "Evidence compilation took weeks of scattered spreadsheet requests.",
        solution: "Structured academic, faculty, and finance data exports from the ERP.",
        benefit: "Accreditation preparation time dropped significantly with reliable data."
      }
    ],
    process: [
      { step: 1, title: "Institution-wide Audit", description: "Reviewing campuses, departments, academic rules, and finance workflows." },
      { step: 2, title: "Architecture Design", description: "Designing multi-campus data, role, and approval architecture." },
      { step: 3, title: "Module Build", description: "Building admissions, academics, examinations, finance, and portal modules." },
      { step: 4, title: "Data Consolidation", description: "Migrating and validating data from existing campus systems." },
      { step: 5, title: "Rollout and Training", description: "Phased campus rollout with training and ongoing governance support." }
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Docker", "AWS Cloud", "Role-based Access Control"],
    deliverables: ["Multi-campus architecture plan", "Academic structure configuration", "Finance and fee setup", "Portal configuration", "Accreditation report templates"],
    industries: ["University", "Education", "Multi-campus Groups", "Affiliated Colleges", "Research Institutions"],
    FAQs: [
      { question: "Can the ERP support different academic structures across campuses?", answer: "Yes. The platform supports central policies with campus-level academic and finance configuration." },
      { question: "How is accreditation reporting handled?", answer: "Structured data exports and dashboards compile academic, faculty, student, and finance evidence for accreditation reviews." },
      { question: "Do students and faculty get self-service access?", answer: "Yes. Dedicated student and faculty portals handle results, fees, course records, and administrative requests." }
    ],
    relatedServiceSlugs: ["college-erp", "data-analytics", "custom-software-development"]
  },
  {
    id: "hospital-management-system",
    slug: "hospital-management-system",
    category: "Industry Software",
    title: "Hospital Management System Company",
    eyebrow: "Hospital Management System",
    heroHeadline:
      "Connect patients, appointments, billing, pharmacy and hospital operations through one secure platform",
    heroDescription:
      "We build hospital management software that connects patient registration, appointments, OPD, IPD, billing, pharmacy, laboratory, medical records, and inventory with secure role-based access and audit trails.",
    primaryCTA: "Request a Hospital Software Consultation",
    secondaryCTA: "Book a Hospital Software Demo",
    heroImage: "/images/hospital-management-premium.webp",
    heroImageAlt: "Hospital administration and medical staff using patient and operations dashboards",
    heroImagePosition: "center 30%",
    overviewTitle: "One secure platform for hospital operations",
    overviewDescription: [
      "Hospitals that manage patient files, appointments, pharmacy, laboratory, and billing separately create long queues, misplaced records, and incomplete patient histories.",
      "Our hospital management system unifies registration, OPD and IPD care, billing, pharmacy, laboratory, medical records, and inventory with strict access controls and audit trails. Patient data remains secure and every charge is captured."
    ],
    problems: [
      { title: "Long patient queues", description: "Manual registration and record search slow down front-desk and OPD flow.", iconName: "Clock" },
      { title: "Fragmented patient history", description: "Prescriptions, lab reports, and visit notes are scattered across files.", iconName: "Shuffle" },
      { title: "Billing gaps", description: "Pharmacy, lab, and procedure charges are missed during final billing.", iconName: "AlertTriangle" }
    ],
    capabilities: [
      { title: "Patient Registration", description: "Digital patient profiles with demographics, history, and UHID-based records.", iconName: "User" },
      { title: "Appointments", description: "Doctor schedules, appointment booking, and queue management.", iconName: "Calendar" },
      { title: "OPD", description: "Outpatient consultations with electronic visit notes and follow-ups.", iconName: "UserCheck" },
      { title: "IPD", description: "Inpatient admission, treatment records, discharge planning, and case files.", iconName: "BedDouble" },
      { title: "Bed Management", description: "Live bed status, allocation, transfers, and discharge tracking.", iconName: "Grid" },
      { title: "Billing", description: "Complete patient billing with packages, procedures, and tax invoices.", iconName: "CreditCard" },
      { title: "Pharmacy", description: "Medicine stock, dispensing, batch tracking, and pharmacy billing.", iconName: "Package" },
      { title: "Laboratory", description: "Test requisitions, sample tracking, lab reports, and result workflows.", iconName: "FileSpreadsheet" },
      { title: "Doctors and Staff", description: "Doctor profiles, duty schedules, and staff role management.", iconName: "Users" },
      { title: "Medical Records", description: "Secure electronic records with versioned history and access control.", iconName: "Lock" },
      { title: "Inventory", description: "Hospital consumables and medicine stock with reorder alerts.", iconName: "Package" },
      { title: "Reports", description: "OPD, IPD, pharmacy, billing, and inventory reports for management.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "Faster Patient Flow", description: "Digital registration and queue management reduce front-desk waiting time.", iconName: "Zap" },
      { title: "Complete Patient History", description: "Visits, prescriptions, and lab reports stay linked to one patient record.", iconName: "CheckCircle" },
      { title: "Secure Access Control", description: "Role-based permissions and audit trails protect sensitive patient data.", iconName: "ShieldCheck" }
    ],
    useCases: [
      {
        title: "Multi-specialty Hospital OPD",
        problem: "Registration, consultations, and billing were disconnected, causing long queues.",
        solution: "A unified OPD workflow with registration, queue management, and integrated billing.",
        benefit: "Patient wait times dropped and billing became accurate and faster."
      },
      {
        title: "Pharmacy and Inventory Control",
        problem: "Medicine stock was tracked on paper, causing expiry losses and shortages.",
        solution: "Pharmacy stock, dispensing, batch tracking, and reorder alerts in the hospital system.",
        benefit: "Stockouts reduced and pharmacy billing reconciled automatically."
      }
    ],
    process: [
      { step: 1, title: "Hospital Workflow Audit", description: "Mapping registration, OPD, IPD, billing, pharmacy, and lab workflows." },
      { step: 2, title: "Security Architecture", description: "Defining role-based access, data encryption, and audit trail rules." },
      { step: 3, title: "Module Build", description: "Developing patient, OPD, IPD, billing, pharmacy, lab, and inventory modules." },
      { step: 4, title: "Data Migration", description: "Importing patient and inventory records with validation." },
      { step: 5, title: "Staff Training and Go-live", description: "Training front desk, clinical, and admin staff with controlled rollout." }
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Role-based Access Control", "Encryption", "SMS / WhatsApp API"],
    deliverables: ["Hospital setup guide", "Role and access configuration", "Patient data migration", "Billing rule setup", "Audit trail configuration"],
    industries: ["Hospital", "Healthcare", "Nursing Homes", "Polyclinics", "Diagnostic Centers"],
    FAQs: [
      { question: "Is patient data access controlled?", answer: "Yes. The system uses role-based access control, encrypted data handling, and audit trails so staff see only the records their role permits." },
      { question: "Can laboratory reports be managed in the system?", answer: "Yes. Test requisitions, sample tracking, and lab report workflows are part of the laboratory module." },
      { question: "Does the system track pharmacy stock?", answer: "Yes. Pharmacy stock, dispensing, batch tracking, and reorder alerts are included in the inventory and pharmacy modules." }
    ],
    relatedServiceSlugs: ["clinic-management", "custom-software-development", "data-analytics"]
  },
  {
    id: "clinic-management",
    slug: "clinic-management",
    category: "Industry Software",
    title: "Clinic Management Software Company",
    eyebrow: "Clinic Management Software",
    heroHeadline:
      "Run appointments, patient records, consultations, prescriptions and billing from one clinic platform",
    heroDescription:
      "We build clinic management software for doctors and reception teams covering appointments, patient records, consultation notes, prescriptions, billing, follow-ups, notifications, and reports for single and multi-doctor clinics.",
    primaryCTA: "Book a Clinic Software Demo",
    secondaryCTA: "Request a Clinic Consultation",
    heroImage: "/images/clinic-management-premium.webp",
    heroImageAlt: "Doctor and receptionist using appointment and patient-record software in a clinic",
    overviewTitle: "Smoothen every patient touchpoint in your clinic",
    overviewDescription: [
      "Clinics lose patients to long waits, missed reminders, and lost paper prescriptions. Staff time goes into phone scheduling, searching records, and manual billing.",
      "Our clinic software gives reception a clear appointment calendar and gives doctors instant access to patient history, consultation notes, prescriptions, and follow-up schedules, with automatic reminders and clear reports."
    ],
    problems: [
      { title: "Missed appointments", description: "No-show appointments empty the schedule without automatic reminders.", iconName: "CalendarOff" },
      { title: "Paper prescription chaos", description: "Patient history and past prescriptions are hard to retrieve at follow-up.", iconName: "FileX" },
      { title: "Manual billing", description: "Consultation and pharmacy billing slows down the front desk.", iconName: "Calculator" }
    ],
    capabilities: [
      { title: "Appointments", description: "Doctor schedules, booking, rescheduling, and daily visit lists.", iconName: "Calendar" },
      { title: "Patient Records", description: "Digital patient profiles with medical history and contact details.", iconName: "User" },
      { title: "Consultation Notes", description: "Structured visit notes that document symptoms, diagnosis, and advice.", iconName: "FileText" },
      { title: "Prescriptions", description: "Digital prescriptions with dosage, duration, and printable formats.", iconName: "Printer" },
      { title: "Billing", description: "Consultation, procedure, and pharmacy billing with invoices and payments.", iconName: "CreditCard" },
      { title: "Follow-ups", description: "Scheduled follow-up reminders tied to each patient and diagnosis.", iconName: "RefreshCw" },
      { title: "Notifications", description: "SMS and WhatsApp reminders for appointments and follow-ups.", iconName: "MessageSquare" },
      { title: "Reports", description: "Patient, revenue, and visit reports for clinic management.", iconName: "BarChart" },
      { title: "Multi-doctor Support", description: "Separate schedules, patient lists, and performance views per doctor.", iconName: "Users" }
    ],
    benefits: [
      { title: "Fewer No-shows", description: "Automatic reminders keep appointment calendars full.", iconName: "CheckCircle" },
      { title: "Better Continuity of Care", description: "Doctors open full patient history at every consultation.", iconName: "Zap" },
      { title: "Faster Front Desk", description: "Billing, scheduling, and records are handled in one system.", iconName: "Clock" }
    ],
    useCases: [
      {
        title: "Multi-doctor Clinic Scheduling",
        problem: "Reception juggled paper diaries for several doctors, causing double bookings.",
        solution: "A shared digital schedule with per-doctor appointment views.",
        benefit: "Double bookings were eliminated and reception work simplified."
      },
      {
        title: "Chronic Care Follow-ups",
        problem: "Patients with chronic conditions missed scheduled reviews.",
        solution: "Automatic follow-up reminders linked to diagnosis and treatment plans.",
        benefit: "Follow-up compliance improved and patient outcomes became trackable."
      }
    ],
    process: [
      { step: 1, title: "Clinic Workflow Review", description: "Mapping scheduling, consultation, prescription, and billing flows." },
      { step: 2, title: "Clinic Setup", description: "Configuring doctors, services, fee rates, and notification templates." },
      { step: 3, title: "Module Build", description: "Developing appointments, records, prescriptions, billing, and reminders." },
      { step: 4, title: "Integration and Testing", description: "Connecting SMS/WhatsApp and validating clinical workflows." },
      { step: 5, title: "Staff Training and Launch", description: "Training doctors and reception and going live with support." }
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "SMS / WhatsApp API", "Role-based Access Control", "Print Templates"],
    deliverables: ["Clinic setup guide", "Doctor and service configuration", "Prescription template design", "Reminder setup", "Staff training sessions"],
    industries: ["Clinic", "Healthcare", "Dental Clinics", "Physiotherapy", "Diagnostic Centers"],
    FAQs: [
      { question: "Can the software manage multiple doctors?", answer: "Yes. Multi-doctor clinics get separate schedules, patient lists, and reporting per doctor." },
      { question: "Can patients receive automatic reminders?", answer: "Yes. Appointment and follow-up reminders are sent through SMS or WhatsApp using configured templates." },
      { question: "Is patient data secure?", answer: "Patient records use role-based access control and are handled with secure storage and privacy in mind." }
    ],
    relatedServiceSlugs: ["hospital-management-system", "custom-software-development", "mobile-app-development"]
  }
];
