import {
  CodeXmlIcon,
  ComputerIcon,
  SmartPhone01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "315-medical",
    companyName: "315 Medical",
    location: "Vietnam",
    positions: [
      {
        id: "1",
        title: "Frontend & Mobile Developer",
        employmentPeriod: {
          start: "09.2024",
        },
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `**Healthcare Information System (HIS) — frontend**
- Developed multi-specialty health examination UIs across 9 clinical areas with Formik and Yup validation for health classification constraints, ICD-10 diagnosis ordering and sync, and specialty conclusions.
- Implemented bulk patient admission and group-examination UIs with client-side Excel import validation, duplicate and existing-patient mismatch checks, and direct queue submission.
- Built a 4-tab recommendation catalog UI for Issue–Recommendation–Service mappings, with bidirectional sync to clinic exam forms and A4/A5 recommendation outputs.
- Extended outpatient and specialty clinical screens with prescription copying, duplicate-medication quantity consolidation, fractional and decimal doses, diagnosis linking, and inline lab results (structured values and PDFs).
- Integrated barcode-based specimen collection, dispatch and status-tracking screens, linked to consumables inventory deduction and reversal updates.
- Built permission-aware clinical and cashier interfaces controlling UI edit states, price visibility, and role-based clinic navigation across multi-branch workflows.
- Implemented client-side PDF, DOCX and Excel generation for regulation-specific health certificates, medical records and health authority export templates.
- Built individual and organizational electronic invoicing interfaces and paginated revenue and receivables reconciliation views with Excel export.`,
        skills: [
          "React",
          "Vite",
          "Redux Toolkit",
          "Redux-Saga",
          "React Router",
          "Ant Design",
          "Formik",
          "Yup",
          "jsPDF",
          "pdf-lib",
          "XLSX",
          "DOCX",
        ],
        isExpanded: true,
      },
      {
        id: "2",
        title: "HR Attendance & Patient Mobile Application",
        employmentPeriod: {
          start: "09.2024",
        },
        icon: <HugeiconsIcon icon={SmartPhone01Icon} strokeWidth={1.75} />,
        description: `- Implemented mobile timekeeping workflows handling employee check-in and check-out edge cases, including late arrivals and early departures.
- Built appointment booking, follow-up scheduling reminder flows, and QR-based promotion redemption features for mobile users.`,
        skills: ["React Native", "TypeScript", "Redux", "React Navigation"],
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "mona-media",
    companyName: "Mona.Media",
    location: "Vietnam",
    positions: [
      {
        id: "1",
        title: "Software Engineer",
        employmentPeriod: {
          start: "12.2023",
          end: "08.2024",
        },
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `**Employee & Appointment Management Platform (PMS)**
- Implemented employee and customer appointment scheduling using FullCalendar and Node.js/Express.js APIs backed by MongoDB, with conflict prevention and centralized schedule management.
- Developed leave, overtime and refund request workflows across MUI frontend forms and Express.js endpoints with MongoDB persistence and input validation.

**Domain & Hosting E-commerce Platform — [mona.host](https://mona.host/)**
- Implemented domain and hosting purchase workflows covering cart state, pricing and quantity updates, checkout validation, billing data, and payment gateway integration.
- Contributed to migrating legacy frontend views to Next.js 14 and TypeScript while delivering stakeholder-requested domain management features.`,
        skills: [
          "Next.js",
          "TypeScript",
          "MUI",
          "TanStack Query",
          "FullCalendar",
          "Node.js",
          "Express.js",
          "MongoDB",
        ],
        isExpanded: true,
      },
    ],
  },
  {
    id: "hd-agency",
    companyName: "HD Agency",
    location: "Vietnam",
    positions: [
      {
        id: "1",
        title: "Software Engineer",
        employmentPeriod: {
          start: "04.2023",
          end: "10.2023",
        },
        icon: <HugeiconsIcon icon={ComputerIcon} strokeWidth={1.75} />,
        description: `**Website Design & Catalog Platform**
- Developed website catalog and customer-review interfaces with category and price filtering, sorting, and search backed by Node.js/Express.js services and MongoDB.`,
        skills: [
          "React",
          "Redux Toolkit",
          "TanStack Query",
          "Tailwind CSS",
          "Node.js",
          "Express.js",
          "MongoDB",
        ],
      },
    ],
  },
]
