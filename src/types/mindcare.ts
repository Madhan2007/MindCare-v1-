export type PageRoute =
  | 'home'
  | 'about'
  | 'psychologist'
  | 'services'
  | 'book'
  | 'resources'
  | 'faq'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'dashboard';

export type ConsultationType = 'online' | 'in_person';

export type AppointmentStatus =
  | 'New'
  | 'Under Review'
  | 'Information Required'
  | 'Alternative Proposed'
  | 'Confirmed'
  | 'Declined'
  | 'Cancelled'
  | 'Completed';

export type CommunicationMethod = 'email' | 'phone' | 'whatsapp';

export type DashboardRole = 'administrator' | 'psychologist';

export interface StatusHistoryEntry {
  id: string;
  timestamp: string;
  actorRole: DashboardRole | 'client';
  action: string;
  note?: string;
}

export interface AppointmentRequest {
  id: string;
  referenceCode: string;
  clientName: string;
  contactEmail?: string;
  contactPhone?: string;
  preferredCommunication: CommunicationMethod;
  consultationType: ConsultationType;
  preferredDate: string; // YYYY-MM-DD
  preferredTime: string; // HH:mm (24h, e.g. '09:30')
  proposedDate?: string;
  proposedTime?: string;
  clientMessage?: string;
  intakeSummaryNote?: string; // Authorized psychologist-only preparation note
  operationalNote?: string; // Shared admin/scheduling coordination note
  status: AppointmentStatus;
  createdAt: string;
  updatedAt: string;
  history: StatusHistoryEntry[];
}

export interface DayAvailability {
  date: string; // YYYY-MM-DD
  blockedSlots: string[]; // e.g. ['14:00']
  isDayClosed?: boolean;
}

export interface CalendarCell {
  dateStr: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isPast: boolean;
  isBookableDay: boolean;
}

export interface TimeSlotState {
  time: string;
  label: string;
  status: 'available' | 'confirmed' | 'pending' | 'blocked';
  pendingCount: number;
}

export interface BookingDraft {
  consultationType: ConsultationType | null;
  preferredDate: string;
  preferredTime: string;
  fullName: string;
  contactInfo: string;
  preferredCommunication: CommunicationMethod;
  optionalMessage: string;
}

export interface BookingValidationErrors {
  fullName?: string;
  contactInfo?: string;
  consultationType?: string;
  schedule?: string;
}

export interface ResourceArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  body: string[];
  isSamplePlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
