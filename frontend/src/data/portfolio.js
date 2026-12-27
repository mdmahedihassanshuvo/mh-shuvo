export const profile = {
  resume:
    "https://drive.google.com/file/d/1H3VmdQ4NAJXdrKwduPKn1CuN6_enuBtA/view?usp=sharing",
  name: "Md Mahedi Hassan Shuvo",
  email: "md.mahedihassanshuvo@outlook.com",
  github: "https://github.com/mdmahedihassanshuvo",
  linkedin: "https://www.linkedin.com/in/md-mahedi-hassan-shuvo/",
  source: "https://github.com/mdmahedihassanshuvo/mdmahedihassanshuvo",
};
export const skills = {
  Backend: ["Python", "Django", "Django REST Framework", "REST APIs"],
  Frontend: ["React", "JavaScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS"],
  Databases: ["PostgreSQL", "MySQL", "SQLite"],
  Mobile: ["Flutter", "Dart", "Android Studio"],
  "AI learning": ["Gemini API", "Prompt design", "Lexical retrieval (RAG)"],
  Tools: ["Git", "GitHub", "Linux", "Postman", "Docker"],
};
export const projectStories = {
  "tiger-one": {
    description:
      "Django backend work for budget distribution, Excel imports, available-budget checks, contractor applications, and project reporting.",
    role: "Backend development · Team contribution",
    audience:
      "Project and operations teams working with DPHE, RHD, and BWDB workflows.",
    challenge:
      "Project teams need to distribute budgets between offices, process spending requests, and manage contractor applications. My work at Tiger Park Limited includes the backend workflows and validations supporting these activities.",
    workflow: [
      "Allocate budgets",
      "Validate requests & applications",
      "Review project reports",
    ],
    contributions: [
      {
        title: "Budget distribution, Excel imports & spending checks",
        description:
          "I built budget-distribution workflows for manual, bulk, and spreadsheet entry. I also worked on available-budget checks used when creating and forwarding demand requests, including how draft distributions and budget versions are handled.",
      },
      {
        title: "Contractor application & document workflows",
        description:
          "I improved contractor-application creation and updates, including category selection, draft/final submissions, and category-linked attachment records. The changes restore missing category records and preserve the appropriate document fields.",
      },
      {
        title: "Project, contract & financial reporting",
        description:
          "I contributed to project and contract APIs, tender/contract creation, payment updates, and financial-reporting views and exports.",
      },
    ],
    value:
      "Budget validation connects spending requests with available allocations. Contractor category and document handling supports consistent application submissions, while reporting makes project and financial records available for review.",
    scope:
      "Budget, contractor-application, and project-reporting work delivered as part of the Tiger Park Limited team.",
    evidence: [
      {
        label: "View my GitHub profile",
        href: "https://github.com/mdmahedihassanshuvo/mdmahedihassanshuvo#-key-projects--contributions",
      },
    ],
  },
  rcc: {
    description:
      "Holding-tax billing and revenue reporting for city corporation services, including quarterly payment allocation, arrears reports, and spreadsheet holding-data imports.",
    role: "Holding-tax workflows & revenue reporting · Team contribution",
    audience:
      "Teams responsible for city corporation revenue services and operational reporting.",
    challenge:
      "Holding-tax records need to remain consistent across fiscal years, quarterly bills, receipts, and arrears. My RCC work includes the billing logic, import workflows, and reports used to work with those records.",
    workflow: [
      "Import holding records",
      "Generate bills & allocate payments",
      "Review collections & arrears",
    ],
    contributions: [
      {
        title: "Holding-tax billing & quarterly payment allocation",
        description:
          "I worked on quarterly bill generation, payment posting, paid/unpaid bill handling, and cancellation of the posting that owns the paid quarter items. I also addressed missing quarter records and printed bill breakdowns.",
      },
      {
        title: "Ward, taxpayer & arrears reports with PDF/Excel exports",
        description:
          "I implemented taxpayer collection reporting and contributed to ward-wise, quarterly, and arrears reports. The work includes date/fiscal-year filters, totals, export layouts, and aligning collections, surcharges, and rebates with payment-quarter and receipt records.",
      },
      {
        title: "Holding-data import & registration repair",
        description:
          "I added demand/collection spreadsheet import and checking commands, generated registration numbers for imported holdings, and repaired registration IDs from source fixtures.",
      },
    ],
    value:
      "These changes address how holding records are imported, how quarterly bills and receipts are represented, and how collection figures are reviewed. The reporting work follows the underlying payment records so staff can inspect current collections and arrears by period and ward.",
    scope:
      "Holding-tax billing, reporting, imports, and citizen-service mobile workflows developed with the Tiger Park Limited team.",
    evidence: [
      {
        label: "View my GitHub profile",
        href: "https://github.com/mdmahedihassanshuvo/mdmahedihassanshuvo#-key-projects--contributions",
      },
    ],
    supporting: [
      {
        title: "Citizen-service mobile forms & application tracking",
        description:
          "In the My Rajshahi mobile application, I also worked on schema-driven service forms, document attachments, API submissions, and a My Applications screen grouping submitted applications and their statuses.",
      },
      {
        title: "Staff access and report usability",
        description:
          "Other contributions include role-based service navigation, administrator-only password management, report pagination, and Bengali PDF/font fixes.",
      },
    ],
  },
  skyhawk: {
    description:
      "Flutter field-reporting and asset-management workflows, with configurable report forms, completion-based progress calculation, and validated asset submissions.",
    role: "Flutter reporting & asset workflows · Team contribution",
    audience:
      "Field staff submitting site reports, recording assets, and reporting task progress.",
    challenge:
      "Different report purposes and site technologies require different fields. Field staff also need to record assets and report progress consistently with completed work. My Skyhawk contributions focus on these reporting and asset workflows.",
    workflow: [
      "Load the relevant template",
      "Complete field & asset information",
      "Validate and submit progress",
    ],
    contributions: [
      {
        title: "Template-driven reports by purpose & site technology",
        description:
          "I implemented report-purpose selection and conditional template fields based on site type and technology. The work includes filtering relevant report sections/BOQ items, validating required fields, and restoring saved template values.",
      },
      {
        title: "Automatic progress calculation & sequential validation",
        description:
          "I calculated working progress from completed template items and restored previously completed items when preparing the next report. I also added sequence checks so later work items cannot be selected before their prerequisites.",
      },
      {
        title: "Dynamic asset forms & attachment uploads",
        description:
          "I built reusable asset forms from template sections, with field validation and handling for saved dropdown values. I also worked on asset attachment uploads, image previews, and multipart document submission after asset creation.",
      },
    ],
    value:
      "Configurable templates present the fields relevant to a report. Progress is derived from selected completed items, with validation of the work sequence. Asset forms and attachments let field staff submit structured asset information alongside supporting material.",
    scope:
      "Report templates, working-progress validation, and asset workflows developed as part of the Tiger Park Limited team.",
    evidence: [
      {
        label: "View my GitHub profile",
        href: "https://github.com/mdmahedihassanshuvo/mdmahedihassanshuvo#-key-projects--contributions",
      },
    ],
    supporting: [
      {
        title: "Notifications, location & localization",
        description:
          "I also contributed to nearby-report alerts, notification-to-report navigation, device location handling, and Bangla/English localization. These support the main reporting workflows.",
      },
    ],
  },
  sohor: {
    description:
      "Mobile application development and improvements for Sohor, as part of my work at Tiger Park Limited.",
    role: "Mobile application development · Team contribution",
    audience: "Users of the Sohor mobile application.",
    challenge:
      "At Tiger Park Limited, I have contributed to the development and improvement of the Sohor mobile application.",
    workflow: [
      "Application development",
      "Product improvements",
      "Mobile integration",
    ],
    contributions: [
      {
        title: "Mobile application development",
        description:
          "I contributed to Sohor’s mobile application development within the Tiger Park Limited engineering team.",
      },
      {
        title: "Ongoing application improvements",
        description:
          "I worked on application improvements as part of the team’s ongoing development work.",
      },
    ],
    value:
      "Sohor is part of my experience contributing to an existing mobile application and working within a shared development team.",
    scope:
      "Mobile application development and improvements at Tiger Park Limited.",
    evidence: [
      {
        label: "View my GitHub profile",
        href: "https://github.com/mdmahedihassanshuvo/mdmahedihassanshuvo#-key-projects--contributions",
      },
    ],
  },
  renthub: {
    description:
      "A rental-property platform for Bangladesh with separate administrator, property-owner, and tenant experiences. My work includes property creation and role-specific dashboards.",
    role: "Django web development · Personal project",
    audience:
      "Property owners listing rentals, tenants looking for a place, and administrators overseeing the platform.",
    challenge:
      "A rental platform serves people with different tasks. Owners need to create listings, tenants need to browse and manage their rental activity, and administrators need an overview of the platform.",
    workflow: [
      "Create a property listing",
      "Browse rental properties",
      "Use a role-specific dashboard",
    ],
    contributions: [
      {
        title: "Property creation and listing interfaces",
        description:
          "I built property-listing and creation pages for adding and viewing rental properties.",
      },
      {
        title: "Dashboards for three user roles",
        description:
          "I added dashboards for administrators, property owners, and renters, then continued refining their interfaces.",
      },
      {
        title: "Navigation and application flow",
        description:
          "I worked on dashboard menus, sidebar styling, and redirects between account and dashboard pages.",
      },
    ],
    value:
      "Separate dashboards organize the tasks for administrators, owners, and tenants. Property-creation and listing pages support the process of adding and browsing rental properties.",
    scope:
      "A personal Django project with a private source repository. My contributions include property pages, role-specific dashboards, and navigation.",
    evidence: [],
  },
  "meal-calculation": {
    description:
      "A shared-meal accounting app that brings members, deposits, expenses, and meal counts together, with meal-rate calculations and charts for comparing contributions and costs.",
    role: "Django application development · Personal project",
    audience:
      "Groups recording shared meals and the members who need to understand their deposits and meal costs.",
    challenge:
      "Shared-meal accounting involves tracking deposits, expenses, and how many meals each member has recorded. This application brings those records together to calculate meal rates and individual costs.",
    workflow: [
      "Record meals & expenses",
      "Calculate meal rate",
      "Review member costs",
    ],
    contributions: [
      {
        title: "Members, deposits, meals, and expenses",
        description:
          "I built the record-management pages for members, deposits, meals, and expenses.",
      },
      {
        title: "Meal-rate and member-cost calculations",
        description:
          "I worked on calculating the meal rate from total expenses and total meals, then calculating each member’s expense from their meal count. This includes handling missing totals and zero meals.",
      },
      {
        title: "Visual comparisons and protected pages",
        description:
          "I added a member deposit-versus-expense bar chart and dashboard charts for deposit and expense distributions. I also worked on protecting application pages.",
      },
    ],
    value:
      "Meal-rate calculations connect shared expenses with recorded meals. Member summaries and charts show how deposits compare with individual costs.",
    scope:
      "A personal Django project with public pull request history. Meal calculations and charts are documented in merged PR #16.",
    evidence: [
      {
        label: "Meal calculations and charts · PR #16",
        href: "https://github.com/mdmahedihassanshuvo/meal-calculation/pull/16",
      },
      {
        label: "Page protection · PR #19",
        href: "https://github.com/mdmahedihassanshuvo/meal-calculation/pull/19",
      },
    ],
  },
  "bashahishab-web": {
    "description": "A deployed household accounting platform that brings rent, utility bills, grocery purchases, shared meals, resident contributions, and monthly settlements into one transparent ledger.",
    "role": "Personal project · Full-stack development with AI assistance",
    "audience": "Household managers, shared-apartment residents, and administrators.",
    "challenge": "Shared households often rely on separate notebooks, spreadsheets, and chat messages to calculate who paid, how much was spent, and what each resident owes. BashaHishab brings those workflows together while keeping each household’s financial records and each resident’s personal statement appropriately scoped.",
    "workflow": [
      "Configure a house & residents",
      "Record deposits, expenses & meals",
      "Calculate & review monthly balances"
    ],
    "contributions": [
      {
        "title": "Role-based household management",
        "description": "The web application separates administrator, manager, and resident experiences. Managers organize rooms, capacity, resident onboarding, and household rules; residents use personal accounts with a mandatory first-login password change. JWT authentication and house-scoped Django REST API permissions protect access."
      },
      {
        "title": "Financial ledger & accurate monthly settlement",
        "description": "Categorized deposits and expenses, itemized grocery purchases, and bulk daily meal entry feed the monthly accounting engine. The system calculates meal rates, prorates shared rent and utility costs, and allocates exact decimal amounts to resident balances. Monthly filtering keeps selected-period deposits consistent with statements."
      },
      {
        "title": "End-to-end web delivery & reporting",
        "description": "React dashboards surface financial trends and activity; managers and residents can review printable monthly statements and meal sheets. The Django backend and React frontend are deployed on Vercel with a dedicated Neon PostgreSQL database. The v1.0.0 release records the initial versioned web source."
      }
    ],
    "value": "The project replaces disconnected household records with a centralized, auditable workflow. Residents can understand their own contributions and cost shares, while managers can review household-level totals and prepare monthly settlements without spreadsheet reconciliation.",
    "scope": "Personal household-management project, separate from professional employment. The live web app requires a user account; the GitHub source and release are private. The Android companion is a separate Flutter project.",
    "evidence": [
      {
        "label": "Open live web application",
        "href": "https://bashahishab.asf.run/"
      },
      {
        "label": "Web v1.0.0 release (private GitHub access)",
        "href": "https://github.com/mdmahedihassanshuvo/BashaHishab/releases/tag/v1.0.0"
      },
      {
        "label": "Web repository (private)",
        "href": "https://github.com/mdmahedihassanshuvo/BashaHishab"
      },
      {
        "label": "Companion Android project",
        "href": "https://shuvocse.pro.bd/#/projects/bashahishab-mobile"
      }
    ],
    "supporting": [
      {
        "title": "Account security & reliability",
        "description": "Phone/password sign-in, token renewal, CSRF protection, role permissions and email OTP recovery when configured; calculations are handled by the server. Records represent accounting entries, not actual payment transfers."
      },
      {
        "title": "Deployment and validation",
        "description": "Separate frontend and Django backend deployments, environment-managed configuration, PostgreSQL migrations, and local API and browser walkthroughs with fictional household data."
      }
    ]
  },
  "bashahishab-mobile": {
    "description": "A native Flutter companion for BashaHishab, designed to bring the same household accounting workflows to Android with role-specific screens and direct integration with the existing Django REST API.",
    "role": "Project owner & product direction · AI-assisted Flutter implementation",
    "audience": "Household managers, residents, and administrators who need access from a phone.",
    "challenge": "The web platform provides the central accounting service, but day-to-day contributions, grocery expenses, and meals often need to be checked or recorded on mobile. The Flutter companion uses the existing backend and server-side permission rules so mobile users do not need a separate household database.",
    "workflow": [
      "Sign in securely",
      "Use role-specific tools",
      "Review and print statements"
    ],
    "contributions": [
      {
        "title": "Native Flutter application with role-based navigation",
        "description": "The app was created with AI assistance under my project requirements using Flutter and Dart, not a website wrapped in a WebView. It provides dedicated administrator, manager, and resident workspaces, with responsive navigation and light/dark themes."
      },
      {
        "title": "API integration & account security",
        "description": "A dedicated API layer connects directly to the existing HTTPS Django REST endpoint. The implementation handles CSRF, JWT access/refresh, secure refresh-token storage, mandatory first-login password change, and logout. Server-side permissions and accounting calculations remain authoritative."
      },
      {
        "title": "Household accounting & Android delivery",
        "description": "Managers can manage household records, track deposits and itemized expenses, and record daily meal counts; residents can view their personal balances and statements. Printable reports use native PDF tooling. The initial Android APK was built and released as a private testing preview via GitHub."
      }
    ],
    "value": "The mobile companion extends the same household ledger to a native application without duplicating the backend. It provides convenient role-appropriate access to everyday accounting and personal statements.",
    "scope": "Personal companion app created with AI assistance and maintained in a separate private Flutter repository. Flutter analysis, automated tests, Android APK build, and isolated API integration checks were completed. Android device testing and production signing are not yet verified; this is an installable testing preview rather than a Play Store release.",
    "evidence": [
      {
        "label": "Download Android APK (private GitHub access)",
        "href": "https://github.com/mdmahedihassanshuvo/BashaHishab-Mobile/releases/download/android-preview/BashaHishab.apk"
      },
      {
        "label": "Android preview release (private)",
        "href": "https://github.com/mdmahedihassanshuvo/BashaHishab-Mobile/releases/tag/android-preview"
      },
      {
        "label": "Flutter source repository (private)",
        "href": "https://github.com/mdmahedihassanshuvo/BashaHishab-Mobile"
      },
      {
        "label": "Live web companion",
        "href": "https://bashahishab.asf.run/"
      },
      {
        "label": "Web project case study",
        "href": "https://shuvocse.pro.bd/#/projects/bashahishab-web"
      }
    ],
    "supporting": [
      {
        "title": "Maintainable feature structure",
        "description": "Core API utilities, account models, services, reusable widgets, and feature-specific screens are separated for easier maintenance."
      },
      {
        "title": "Shared backend and validation",
        "description": "The app reuses the web project's existing endpoints. Integration checks exercised login, role-scoped access, resident creation, meal and expense records, statements, token refresh, and logout against an isolated Django database."
      }
    ]
  },
};
const projectList = [
  {
    id: "tiger-one",
    title: "Tiger One",
    category: "Professional",
    number: "01",
    subtitle: "Project management & operations",
    stack: ["Django", "PostgreSQL", "APIs"],
    link: "https://github.com/mdmahedihassanshuvo/mdmahedihassanshuvo",
    linkLabel: "Contribution overview",
    note: "Team contribution at Tiger Park Limited. Scope described in my public GitHub profile.",
  },
  {
    id: "rcc",
    title: "RCC",
    category: "Professional",
    number: "02",
    subtitle: "Holding-tax billing & revenue reports",
    stack: ["Python", "PostgreSQL", "Reporting"],
    link: "https://github.com/mdmahedihassanshuvo/mdmahedihassanshuvo",
    linkLabel: "Contribution overview",
    note: "Team contribution at Tiger Park Limited.",
  },
  {
    id: "skyhawk",
    title: "Skyhawk",
    category: "Mobile",
    number: "03",
    subtitle: "Field reports, assets & work progress",
    stack: ["Flutter", "Dart", "Mobile APIs"],
    link: "https://github.com/mdmahedihassanshuvo/mdmahedihassanshuvo",
    linkLabel: "Contribution overview",
    note: "Team contribution at Tiger Park Limited.",
  },
  {
    id: "sohor",
    title: "Sohor",
    category: "Mobile",
    number: "04",
    subtitle: "Mobile application development",
    stack: ["Flutter", "Mobile integration"],
    link: "https://github.com/mdmahedihassanshuvo/mdmahedihassanshuvo",
    linkLabel: "Contribution overview",
    note: "Scope described in my public GitHub profile.",
  },
  {
    id: "renthub",
    title: "RentHub",
    category: "Personal",
    number: "05",
    subtitle: "A rental platform for Bangladesh",
    stack: ["Django", "PostgreSQL", "Bootstrap"],
    note: "Personal project. Source repository is private.",
  },
  {
    id: "meal-calculation",
    title: "Meal Calculation",
    category: "Personal",
    number: "06",
    subtitle: "Shared-meal accounting",
    stack: ["Python", "Django", "Chart.js"],
    link: "https://github.com/mdmahedihassanshuvo/meal-calculation",
    linkLabel: "View repository",
    note: "Personal project with public commit and pull request history.",
  },
  {
    "id": "bashahishab-web",
    "video": {
      "src": "bashahishab-web-demo.mp4",
      "poster": "bashahishab-web-demo-poster.jpg",
      "title": "BashaHishab Manager & Resident walkthrough",
      "duration": "4:23",
      "caption": "Recorded before the v1.0.0 release in a local environment using fictional household data."
    },
    "title": "BashaHishab — Web",
    "category": "Personal",
    "number": "07",
    "subtitle": "Household expense & meal management",
    "stack": [
      "Python",
      "Django REST Framework",
      "React",
      "PostgreSQL",
      "Vercel",
      "Neon"
    ],
    "action": {
      "href": "https://bashahishab.asf.run/",
      "label": "Open live web app"
    },
    "note": "Personal full-stack project. Published web release v1.0.0; source repository is private."
  },
  {
    "id": "bashahishab-mobile",
    "title": "BashaHishab — Android",
    "category": "Mobile",
    "number": "08",
    "subtitle": "Native Flutter companion app",
    "stack": [
      "Flutter",
      "Dart",
      "Django REST API",
      "JWT",
      "Secure Storage",
      "GitHub Actions"
    ],
    "action": {
      "href": "https://github.com/mdmahedihassanshuvo/BashaHishab-Mobile/releases/download/android-preview/BashaHishab.apk",
      "label": "Download APK (GitHub access required)"
    },
    "note": "Personal mobile project; AI-assisted implementation. Android testing preview; private GitHub access required."
  },
];
export const projects = projectList.map((project) => ({
  ...project,
  description: projectStories[project.id].description,
}));
