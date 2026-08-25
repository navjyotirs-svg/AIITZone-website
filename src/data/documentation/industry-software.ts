import { article, list, note, paragraph, steps, table, tip, warning } from "./helpers";
import type { DocumentationArticle } from "./types";

export const industrySoftwareArticles: DocumentationArticle[] = [
  article({
    slug: "restaurant-pos-setup",
    categoryId: "industry-software",
    title: "Restaurant POS — Menu, Tables & Kitchen",
    description:
      "Set up menu items with availability, table layouts, kitchen tickets and settlement.",
    keywords: ["restaurant", "POS", "menu", "kitchen", "tables", "orders"],
    readMinutes: 7,
    updatedAt: "2026-02-25",
    sections: [
      {
        id: "menu-setup",
        heading: "Menu and item setup",
        blocks: [
          steps([
            "Create menu categories such as Starters, Main Course and Beverages.",
            "Add items with price, tax rate and kitchen you want to send tickets to.",
            "Set availability — for example, only during lunch hours.",
            "Add modifiers such as spice level or serving size.",
            "Save and publish the menu to POS counters.",
          ]),
          tip("Use outlet groups to show different menus in different branches from one item master."),
        ],
      },
      {
        id: "table-layout",
        heading: "Floor and table layout",
        blocks: [
          paragraph(
            "Draw your floor plan as a grid and assign each table a number and seating capacity. Tables can be grouped into sections linked to waiters."
          ),
          warning("Only enable table service if you use open/held bills. Quick-serve counters should leave tables disabled."),
        ],
      },
      {
        id: "kitchen",
        heading: "Kitchen display and tickets",
        blocks: [
          paragraph(
            "Submitted orders push KOT tickets to the correct kitchen station as an order is fired. Items can route by course or by station such as Grill or Cold."
          ),
          list([
            "Fired orders appear on the kitchen screen immediately.",
            "Preparation statuses are confirmed over the counter screen.",
            "Once prepared, the order returns to the POS for billing.",
          ]),
        ],
      },
      {
        id: "closing",
        heading: "Closing and settling",
        blocks: [
          paragraph(
            "Close tables when guests pay. Split-bill options cover per-person divides, and the day-end soft count compares cash in the drawer to expected totals."
          ),
        ],
      },
    ],
    relatedArticleIds: ["billing-pos-first-bill", "inventory-setup", "hotel-reservations-guide"],
  }),

  article({
    slug: "hotel-reservations-guide",
    categoryId: "industry-software",
    title: "Hotel — Reservations & Room Status",
    description:
      "Create reservations, assign rooms, track housekeeping status and bill a guest stay.",
    keywords: ["hotel", "reservations", "rooms", "front desk", "stay billing"],
    readMinutes: 7,
    updatedAt: "2026-02-26",
    sections: [
      {
        id: "reservation",
        heading: "Create a reservation",
        blocks: [
          steps([
            "Add a guest record, or attach the stay to an existing guest profile.",
            "Choose dates, room type and rate plan.",
            "Add services and advance defined during booking.",
            "Save the reservation with a confirmation number.",
            "Print the confirmation note for the guest.",
          ]),
        ],
      },
      {
        id: "room-status",
        heading: "Room status board",
        blocks: [
          paragraph(
            "The room board shows the live status of every room — Vacant, Occupied, Dirty, Cleaning or Out of Order. Status is updated by front desk and housekeeping together."
          ),
          table(
            ["Status", "Meaning", "Next action"],
            [
              ["VC — Vacant & Clean", "Ready to sell", "Assign on arrival"],
              ["OC — Occupied", "Guest in house", "Billing towards stay"],
              ["VI — Vacant & Dirty", "Awaiting cleaning", "Housekeeping claim"],
              ["OOO — Out of Order", "Not available", "Maintenance ticket"],
            ]
          ),
        ],
      },
      {
        id: "check-in-out",
        heading: "Check-in and check-out",
        blocks: [
          paragraph(
            "Checking in moves the reservation to a current stay and opens a folio. Folio postings record room nights, services and taxes. Check-out settles the folio and frees the room."
          ),
          tip("Post mini-bar and restaurant charges from the folio so guests pay one bill."),
        ],
      },
      {
        id: "daily-reports",
        heading: "Daily reports",
        blocks: [
          paragraph(
            "Use the night audit to close the day: it validates room rates, posts overnights and produces the occupancy and revenue report for management."
          ),
        ],
      },
    ],
    relatedArticleIds: ["restaurant-pos-setup", "billing-pos-first-bill", "payment-gateway-setup"],
  }),

  article({
    slug: "school-erp-admissions-fees",
    categoryId: "industry-software",
    title: "School ERP — Admissions, Attendance & Fees",
    description:
      "Manage admission pipelines, class-wise attendance, fee structures and fee collection.",
    keywords: ["school", "erp", "admissions", "attendance", "fees", "students"],
    readMinutes: 8,
    updatedAt: "2026-02-27",
    sections: [
      {
        id: "admissions",
        heading: "Admissions",
        blocks: [
          steps([
            "Create the academic year and sections.",
            "Start an admission enquiry with the parent and child details.",
            "Record documents and any test or interaction notes.",
            "Convert the enquiry to an admission when confirmed.",
            "Generate the student number from the class sequence.",
          ]),
          note("Admissions keep the full enquiry history, useful for re-admission and reporting."),
        ],
      },
      {
        id: "attendance",
        heading: "Class attendance",
        blocks: [
          list([
            "Mark a whole class present in one action and then flag absentees.",
            "Delegate per-class marking to the class teacher role.",
            "Auto-compute daily attendance and monthly percentages.",
            "Send absence alerts to parents when enabled.",
          ]),
        ],
      },
      {
        id: "fees",
        heading: "Fee structures and receipts",
        blocks: [
          paragraph(
            "Fee structures group instalments by term and class. Collections then produce receipts that print with school branding."
          ),
          table(
            ["Fee type", "Charge", "Due"],
            [
              ["Tuition", "Per term", "1 April, 1 July, 1 October"],
              ["Transport", "Monthly", "1st of month"],
              ["Library / Lab", "Per term", "With tuition"],
            ]
          ),
        ],
      },
    ],
    relatedArticleIds: ["college-semester-guide", "inventory-setup", "user-roles-permissions"],
  }),

  article({
    slug: "college-semester-guide",
    categoryId: "industry-software",
    title: "College & University — Semester & Exams",
    description:
      "Run semesters, cohorts, course registration, examinations and results for larger campuses.",
    keywords: ["college", "university", "semester", "exams", "results", "courses"],
    readMinutes: 7,
    updatedAt: "2026-02-28",
    sections: [
      {
        id: "academic-structure",
        heading: "Academic structure",
        blocks: [
          paragraph(
            "Model the institution as departments, programmes and courses. Semester instances then bind courses to cohorts for the period."
          ),
          list([
            "Programmes define durations and credit rules.",
            "Courses carry credit, division and assessment pattern.",
            "Semesters snapshot the active courses per programme.",
          ]),
        ],
      },
      {
        id: "enrollments",
        heading: "Enroll students",
        blocks: [
          steps([
            "Register students to the correct programme.",
            "Enrol each student into the active semester.",
            "Use bulk enrolment to move a whole cohort at once.",
            "Verify seat counts against capacity.",
          ]),
        ],
      },
      {
        id: "exams-grades",
        heading: "Examinations and results",
        blocks: [
          paragraph(
            "Exam schedules set dates per course. Marks entry supports internal and external marks, and grade point conversion is automatic where configured."
          ),
          tip("Draft grades first, review them, then publish — publishing makes results visible to students."),
        ],
      },
    ],
    relatedArticleIds: ["school-erp-admissions-fees", "dashboard-navigation", "data-synchronization"],
  }),

  article({
    slug: "hospital-opd-ipd",
    categoryId: "industry-software",
    title: "Hospital — OPD & IPD Registration",
    description:
      "Register OPD and IPD patients, manage ward admissions and produce discharge summaries.",
    keywords: ["hospital", "opd", "ipd", "patients", "wards", "discharge"],
    readMinutes: 7,
    updatedAt: "2026-03-01",
    sections: [
      {
        id: "patient-master",
        heading: "Patient master and queues",
        blocks: [
          steps([
            "Register the patient at the reception desk.",
            "Assign a queue for OPD consultation.",
            "Link insurance or OPD card details if applicable.",
            "Track the visit status through the board.",
          ]),
        ],
      },
      {
        id: "ipd",
        heading: "IPD admission",
        blocks: [
          paragraph(
            "Admission converts an OPD visit or stands alone for planned cases. Choose a bed from the ward board, set the attending doctor and open an IPD folio."
          ),
          list([
            "Ward and bed allocation with live availability.",
            "Daily nursing notes and doctor visits against the case.",
            "Consumable issues charged to the IPD bill.",
          ]),
        ],
      },
      {
        id: "discharge",
        heading: "Discharge and summary",
        blocks: [
          paragraph(
            "Discharge closes the bed and generates an IPD summary with diagnosis, procedures and discharge advice. The bill finalises once payments and insurance notes are applied."
          ),
        ],
      },
    ],
    relatedArticleIds: ["clinic-appointments", "payment-gateway-setup", "backup-recovery"],
  }),

  article({
    slug: "clinic-appointments",
    categoryId: "industry-software",
    title: "Clinic — Appointments & Prescriptions",
    description:
      "Book appointments, record consultations and issue prescriptions and billing from one visit.",
    keywords: ["clinic", "appointments", "prescriptions", "doctor", "consultation"],
    readMinutes: 6,
    updatedAt: "2026-03-02",
    sections: [
      {
        id: "slots",
        heading: "Doctor slots and appointments",
        blocks: [
          steps([
            "Add doctors and their consulting hours.",
            "Generate daily or weekly slot templates.",
            "Book a slot for a patient, new or existing.",
            "Confirm the appointment by SMS or email.",
          ]),
          warning("Slot conflicts are blocked only when double booking rules are on — enable it in clinic settings to prevent overlap."),
        ],
      },
      {
        id: "consultation",
        heading: "Consultation and prescription",
        blocks: [
          paragraph(
            "The consultation screen collects symptoms, diagnoses and vitals. Prescriptions draft typed or template-based medicines, doses and advice, then print or share digitally."
          ),
        ],
      },
      {
        id: "follow-up",
        heading: "Follow-up and billing",
        blocks: [
          paragraph(
            "Mark consultations for follow-up to surface reminders, and bill consultation or procedure at the front desk in the same flow."
          ),
        ],
      },
    ],
    relatedArticleIds: ["hospital-opd-ipd", "billing-pos-first-bill", "ai-chatbot-launch"],
  }),
];