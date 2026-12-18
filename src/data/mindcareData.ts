import {
  AppointmentRequest,
  DayAvailability,
  FaqItem,
  ResourceArticle,
} from '../types/mindcare';

export const IMAGES = {
  heroPortrait: '/src/assets/images/hero_calm_portrait_1797527099009.jpg',
  psychologistPortrait: '/src/assets/images/psychologist_placeholder_1797527100997.jpg',
  onlineConsultation: '/src/assets/images/online_consultation_space_1797527101318.jpg',
  inPersonSanctuary: '/src/assets/images/in_person_sanctuary_1797527101199.jpg',
  aboutStillness: '/src/assets/images/about_editorial_stillness_1797527102594.jpg',
};

export const PSYCHOLOGIST_PROFILE = {
  name: '[Placeholder: Psychologist Full Name, RPsy]',
  roleLabel: 'Licensed Psychologist · MindCare Lead Practitioner',
  credentialsPlaceholder: '[Placeholder: Verified Academic Degrees & Qualifications]',
  registrationPlaceholder: '[Placeholder: PRC License / Registration Number]',
  experiencePlaceholder: '[Placeholder: Years of Clinical Practice & Background]',
  languagesPlaceholder: '[Placeholder: Consultation Languages, e.g., English, Filipino]',
  approachPlaceholder:
    '[Placeholder: Verified Therapeutic Approach — To be confirmed by the psychologist before publication. Describes a calm, respectful, and collaborative space tailored to each individual.]',
  confirmedPracticeAreas: [
    '[Placeholder: Confirmed Practice Area 1 — Pending client confirmation]',
    '[Placeholder: Confirmed Practice Area 2 — Pending client confirmation]',
    '[Placeholder: Confirmed Practice Area 3 — Pending client confirmation]',
  ],
};

export const CONTACT_PLACEHOLDERS = {
  email: '[Placeholder: appointments@mindcare-domain.ph]',
  phone: '[Placeholder: +63 (02) 0000-0000 / Mobile]',
  whatsapp: '[Placeholder: +63 9XX XXX XXXX (WhatsApp)]',
  clinicAddress:
    '[Placeholder: Physical clinic address in the Philippines — shared upon confirmation of an in-person appointment]',
  operatingHours: '[Placeholder: Operating hours to be confirmed by MindCare]',
  responseTime: '[Placeholder: Expected team response window to be confirmed by client]',
};

export const SAMPLE_RESOURCES: ResourceArticle[] = [
  {
    id: 'res-1',
    slug: 'preparing-for-your-first-consultation',
    title: 'What to Expect Before Your First Consultation',
    category: 'Getting Started',
    publishedDate: 'Sample · Editable Placeholder',
    readTime: '3 min read',
    excerpt:
      'An introductory placeholder guide explaining how an initial conversation typically begins, without pressure to share everything at once.',
    body: [
      '[Placeholder Educational Content — Requires professional review by the MindCare psychologist prior to publication.]',
      'Reaching out for psychological support can feel unfamiliar, especially if it is your first time speaking with a professional. You do not need to have a clear summary or know all the answers before your conversation begins.',
      'During an initial consultation, the focus is simply on getting acquainted, discussing what brought you to MindCare at a pace that feels manageable, and clarifying how both of you may choose to work together.',
      'This sample article demonstrates layout and typography for the MindCare resource library. Final educational materials will be authored or approved directly by the licensed psychologist.',
    ],
    isSamplePlaceholder: true,
  },
  {
    id: 'res-2',
    slug: 'creating-a-quiet-space-for-online-sessions',
    title: 'Preparing a Comfortable Space for an Online Consultation',
    category: 'Online Care',
    publishedDate: 'Sample · Editable Placeholder',
    readTime: '4 min read',
    excerpt:
      'Simple, practical considerations—from audio privacy to lighting—for attending a Google Meet consultation from home.',
    body: [
      '[Placeholder Educational Content — Requires professional review by the MindCare psychologist prior to publication.]',
      'When attending an online consultation via Google Meet, a quiet corner where you feel reasonably uninterrupted can help make the conversation more comfortable.',
      'Using earphones, keeping a glass of water nearby, and checking your internet connection a few minutes ahead of your confirmed schedule are small steps that help reduce technical distractions.',
      'Meeting links and joining details are shared privately by the MindCare team once your appointment request has been reviewed and confirmed.',
    ],
    isSamplePlaceholder: true,
  },
  {
    id: 'res-3',
    slug: 'understanding-appointment-requests-vs-instant-booking',
    title: 'Why MindCare Reviews Appointment Requests Personally',
    category: 'How Care Works',
    publishedDate: 'Sample · Editable Placeholder',
    readTime: '2 min read',
    excerpt:
      'How our team reviews schedule preferences thoughtfully to keep sessions unhurried and well-coordinated.',
    body: [
      '[Placeholder Educational Content — Requires professional review by the MindCare psychologist prior to publication.]',
      'Because MindCare is centered around one dedicated psychologist, every consultation request is reviewed by the psychologist and coordinator before confirmation.',
      'This allows the team to verify availability accurately, coordinate online or in-person logistics, and suggest an alternative time if your first choice is already spoken for.',
    ],
    isSamplePlaceholder: true,
  },
  {
    id: 'res-4',
    slug: 'pausing-when-things-feel-heavy',
    title: 'Gentle Ways to Ground Yourself While Waiting for Support',
    category: 'Everyday Wellbeing',
    publishedDate: 'Sample · Editable Placeholder',
    readTime: '4 min read',
    excerpt:
      'A sample reflective reading on noticing overwhelm without judgment. Not a substitute for clinical guidance.',
    body: [
      '[Placeholder Educational Content — Requires professional review by the MindCare psychologist prior to publication. This sample does not constitute medical or clinical advice.]',
      'When daily responsibilities feel overwhelming, taking brief pauses to notice your breathing, step away from screens, or rest in natural light can provide a small moment of steadiness.',
      'If you are experiencing acute distress or an immediate safety concern, please reach out to local emergency services or crisis hotlines immediately rather than waiting for an appointment confirmation.',
    ],
    isSamplePlaceholder: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Services',
    question: 'What does MindCare offer?',
    answer:
      'MindCare connects individuals in the Philippines with one licensed psychologist for either online consultations via Google Meet or scheduled in-person appointments. Specific clinical service descriptions and fees are confirmed directly once finalized by the practice.',
  },
  {
    id: 'faq-2',
    category: 'Psychologist',
    question: 'Who provides the consultations?',
    answer:
      'All consultations are provided by a single licensed psychologist at MindCare. Verified qualifications, PRC registration details, and biography placeholders on the Psychologist Profile page will be populated directly with the practitioner’s confirmed credentials.',
  },
  {
    id: 'faq-3',
    category: 'Booking',
    question: 'How does the appointment request process work?',
    answer:
      'You choose either an online or in-person format, pick a preferred date and time slot, and provide your name and preferred contact details. Submitting the form sends a request to our team—it is not an instant confirmation.',
  },
  {
    id: 'faq-4',
    category: 'Confirmation',
    question: 'How will I know when my appointment is confirmed?',
    answer:
      'The psychologist and authorised administrator review requests together. Once your schedule is confirmed—or if an alternative time needs to be proposed—the team will contact you via your chosen communication channel.',
  },
  {
    id: 'faq-5',
    category: 'First Session',
    question: 'What happens during an initial appointment?',
    answer:
      'You do not need to prepare a detailed medical history before reaching out. Your initial session is a calm, respectful conversation to help you settle in, share what feels comfortable, and discuss next steps together.',
  },
  {
    id: 'faq-6',
    category: 'Online',
    question: 'How do online consultations work?',
    answer:
      'Online consultations take place through Google Meet. After your appointment request is reviewed and confirmed, the MindCare team shares your private meeting link and joining instructions ahead of the session.',
  },
  {
    id: 'faq-7',
    category: 'In-Person',
    question: 'Where are in-person appointments held?',
    answer:
      'The physical clinic address is currently a placeholder and will be provided directly by the MindCare team once your scheduled in-person appointment has been verified and confirmed.',
  },
  {
    id: 'faq-8',
    category: 'Privacy',
    question: 'How is my privacy approached?',
    answer:
      'We intentionally ask only for essential scheduling contact details on our request form. Note: this interactive prototype stores demonstration state locally in your browser and does not transmit real patient records.',
  },
  {
    id: 'faq-9',
    category: 'Scheduling',
    question: 'Can I reschedule or cancel a request?',
    answer:
      'Yes. You can communicate schedule changes directly with the MindCare coordinator once they reach out, using your preferred contact method. Confirmed rescheduling policies will be shared upon clinic onboarding.',
  },
  {
    id: 'faq-10',
    category: 'Safety',
    question: 'Is MindCare an emergency or crisis hotline?',
    answer:
      'No. Because appointment requests are reviewed manually and are not instant, MindCare cannot respond to urgent psychiatric or medical emergencies. If you are in immediate danger or crisis in the Philippines, please contact local emergency services (911) or the National Center for Mental Health (NCMH) Crisis Hotline.',
  },
];

/**
 * Deterministic fictional demonstration data for the management dashboard.
 * Uses local reference dates relative to 2026-12-17 so Today's Schedule & Upcoming always populate cleanly.
 */
export const INITIAL_DEMO_REQUESTS: AppointmentRequest[] = [
  {
    id: 'demo-101',
    referenceCode: 'MC-2612-01',
    clientName: 'Andrea Villanueva',
    contactEmail: 'andrea.v@demo.example',
    preferredCommunication: 'email',
    consultationType: 'online',
    preferredDate: '2026-12-17',
    preferredTime: '10:30',
    clientMessage: 'Prefer a quiet morning check-in via Google Meet if available.',
    intakeSummaryNote: 'First-time inquiry; requested calm introductory pace.',
    operationalNote: 'Google Meet link details prepared for confirmation.',
    status: 'Confirmed',
    createdAt: '2026-12-15T06:20:00Z',
    updatedAt: '2026-12-16T02:15:00Z',
    history: [
      {
        id: 'h-1',
        timestamp: '2026-12-16T02:15:00Z',
        actorRole: 'psychologist',
        action: 'Status updated to Confirmed',
        note: 'Confirmed 10:30 AM online slot.',
      },
      {
        id: 'h-2',
        timestamp: '2026-12-15T06:20:00Z',
        actorRole: 'client',
        action: 'Appointment request submitted',
      },
    ],
  },
  {
    id: 'demo-102',
    referenceCode: 'MC-2612-02',
    clientName: 'Rafael Mendoza',
    contactPhone: '+63 917 555 0142',
    preferredCommunication: 'whatsapp',
    consultationType: 'in_person',
    preferredDate: '2026-12-17',
    preferredTime: '15:00',
    clientMessage: 'Looking for an afternoon face-to-face consultation.',
    intakeSummaryNote: 'In-person orientation note pending initial conversation.',
    operationalNote: 'Clinic directions ready to send upon confirmation.',
    status: 'Confirmed',
    createdAt: '2026-12-14T11:00:00Z',
    updatedAt: '2026-12-15T08:45:00Z',
    history: [
      {
        id: 'h-3',
        timestamp: '2026-12-15T08:45:00Z',
        actorRole: 'administrator',
        action: 'Status updated to Confirmed',
        note: 'Coordinated in-person confirmation with psychologist.',
      },
    ],
  },
  {
    id: 'demo-103',
    referenceCode: 'MC-2612-03',
    clientName: 'Clarisse Reyes',
    contactEmail: 'clarisse.r@demo.example',
    preferredCommunication: 'email',
    consultationType: 'online',
    preferredDate: '2026-12-18',
    preferredTime: '09:00',
    clientMessage: 'First time inquiring about psychotherapy; feeling a bit nervous.',
    operationalNote: 'Awaiting review from psychologist.',
    status: 'New',
    createdAt: '2026-12-17T01:10:00Z',
    updatedAt: '2026-12-17T01:10:00Z',
    history: [
      {
        id: 'h-4',
        timestamp: '2026-12-17T01:10:00Z',
        actorRole: 'client',
        action: 'Appointment request submitted',
      },
    ],
  },
  {
    id: 'demo-104',
    referenceCode: 'MC-2612-04',
    clientName: 'Paolo Bautista',
    contactPhone: '+63 918 555 0198',
    preferredCommunication: 'phone',
    consultationType: 'in_person',
    preferredDate: '2026-12-18',
    preferredTime: '13:30',
    clientMessage: 'Would prefer in-person if afternoon clinic schedule is open.',
    operationalNote: 'Checking afternoon room schedule.',
    status: 'Under Review',
    createdAt: '2026-12-16T07:40:00Z',
    updatedAt: '2026-12-16T14:20:00Z',
    history: [
      {
        id: 'h-5',
        timestamp: '2026-12-16T14:20:00Z',
        actorRole: 'administrator',
        action: 'Status updated to Under Review',
        note: 'Verifying afternoon availability.',
      },
    ],
  },
  {
    id: 'demo-105',
    referenceCode: 'MC-2612-05',
    clientName: 'Bianca Lim',
    contactEmail: 'bianca.lim@demo.example',
    preferredCommunication: 'email',
    consultationType: 'online',
    preferredDate: '2026-12-17',
    preferredTime: '10:30',
    proposedDate: '2026-12-19',
    proposedTime: '10:30',
    clientMessage: 'Hoping for a morning slot this week.',
    operationalNote: 'Original 10:30 AM slot on Dec 17 was already confirmed; proposed Dec 19.',
    status: 'Alternative Proposed',
    createdAt: '2026-12-15T12:00:00Z',
    updatedAt: '2026-12-16T05:30:00Z',
    history: [
      {
        id: 'h-6',
        timestamp: '2026-12-16T05:30:00Z',
        actorRole: 'administrator',
        action: 'Proposed alternative: Sat, December 19, 2026 at 10:30 AM',
        note: 'Original time already confirmed for another client.',
      },
    ],
  },
  {
    id: 'demo-106',
    referenceCode: 'MC-2612-06',
    clientName: 'Miguel Aquino',
    contactPhone: '+63 927 555 0110',
    preferredCommunication: 'whatsapp',
    consultationType: 'online',
    preferredDate: '2026-12-21',
    preferredTime: '16:30',
    clientMessage: 'Following up after workday hours.',
    operationalNote: 'Asked client to confirm whether weekday 4:30 PM works reliably.',
    status: 'Information Required',
    createdAt: '2026-12-16T09:15:00Z',
    updatedAt: '2026-12-16T16:00:00Z',
    history: [
      {
        id: 'h-7',
        timestamp: '2026-12-16T16:00:00Z',
        actorRole: 'administrator',
        action: 'Status updated to Information Required',
      },
    ],
  },
  {
    id: 'demo-107',
    referenceCode: 'MC-2612-07',
    clientName: 'Isabel Soriano',
    contactEmail: 'isabel.s@demo.example',
    preferredCommunication: 'email',
    consultationType: 'online',
    preferredDate: '2026-12-14',
    preferredTime: '09:00',
    intakeSummaryNote: 'Initial consultation completed calmly.',
    operationalNote: 'Session concluded; no follow-up requested yet.',
    status: 'Completed',
    createdAt: '2026-12-11T04:00:00Z',
    updatedAt: '2026-12-14T10:00:00Z',
    history: [
      {
        id: 'h-8',
        timestamp: '2026-12-14T10:00:00Z',
        actorRole: 'psychologist',
        action: 'Status updated to Completed',
      },
    ],
  },
];

export const INITIAL_AVAILABILITY_OVERRIDES: Record<string, DayAvailability> = {
  '2026-12-19': {
    date: '2026-12-19',
    blockedSlots: ['15:00', '16:30'], // Saturday afternoon closed in demo schedule
  },
};
