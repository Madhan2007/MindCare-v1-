import {
  AppointmentRequest,
  AppointmentStatus,
  BookingDraft,
  BookingValidationErrors,
  CalendarCell,
  DashboardRole,
  DayAvailability,
  TimeSlotState,
} from '../types/mindcare';

export const STANDARD_DEMO_SLOTS: { time: string; label: string }[] = [
  { time: '09:00', label: '9:00 AM' },
  { time: '10:30', label: '10:30 AM' },
  { time: '13:30', label: '1:30 PM' },
  { time: '15:00', label: '3:00 PM' },
  { time: '16:30', label: '4:30 PM' },
];

export const ACTIVE_PENDING_STATUSES: AppointmentStatus[] = [
  'New',
  'Under Review',
  'Information Required',
  'Alternative Proposed',
];

export function formatTimeLabel(time24: string): string {
  const match = STANDARD_DEMO_SLOTS.find((s) => s.time === time24);
  if (match) return match.label;
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-PH', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function toDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Generates a 6-week (42-day) or 5-week (35-day) Sunday-first calendar grid for a given year and 0-indexed month.
 */
export function generateMonthCalendar(
  year: number,
  month: number,
  referenceTodayStr: string
): CalendarCell[] {
  const firstOfMonth = new Date(year, month, 1);
  const startDayOfWeek = firstOfMonth.getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = startDayOfWeek + daysInMonth > 35 ? 42 : 35;

  const cells: CalendarCell[] = [];
  for (let i = 0; i < totalCells; i++) {
    const cellDate = new Date(year, month, 1 - startDayOfWeek + i);
    const dateStr = toDateStr(cellDate);
    const isCurrentMonth = cellDate.getMonth() === month && cellDate.getFullYear() === year;
    const isPast = dateStr < referenceTodayStr;
    const dayOfWeek = cellDate.getDay();
    // Demonstration schedule: Monday–Saturday open, Sundays closed
    const isBookableDay = !isPast && dayOfWeek !== 0;

    cells.push({
      dateStr,
      dayNumber: cellDate.getDate(),
      isCurrentMonth,
      isPast,
      isBookableDay,
    });
  }
  return cells;
}

export function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = trimmed.replace(/[\s\-()+]/g, '');
  const phoneRegex = /^\d{7,15}$/;
  return emailRegex.test(trimmed) || phoneRegex.test(digitsOnly);
}

export function validateContactStep(draft: BookingDraft): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  if (!draft.consultationType) {
    errors.consultationType = 'Please choose online or in-person consultation.';
  }
  if (!draft.preferredDate || !draft.preferredTime) {
    errors.schedule = 'Please select a preferred date and time slot.';
  }
  if (!draft.fullName.trim() || draft.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name or preferred name.';
  }
  if (!isValidEmailOrPhone(draft.contactInfo)) {
    errors.contactInfo = 'Please provide a valid email address or mobile number.';
  }
  return errors;
}

/**
 * Checks whether confirming a slot at (date, time) would overlap an already-Confirmed appointment.
 */
export function hasConfirmedConflict(
  requests: AppointmentRequest[],
  date: string,
  time: string,
  excludeRequestId?: string
): AppointmentRequest | undefined {
  return requests.find(
    (req) =>
      req.id !== excludeRequestId &&
      req.status === 'Confirmed' &&
      req.preferredDate === date &&
      req.preferredTime === time
  );
}

export function getDaySlotsWithStatus(
  dateStr: string,
  requests: AppointmentRequest[],
  availabilityOverrides: Record<string, DayAvailability>
): TimeSlotState[] {
  const override = availabilityOverrides[dateStr];
  const dayOfWeek = (() => {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d).getDay();
  })();

  const isClosed = override?.isDayClosed || dayOfWeek === 0;

  return STANDARD_DEMO_SLOTS.map((slot) => {
    if (isClosed || override?.blockedSlots.includes(slot.time)) {
      return {
        time: slot.time,
        label: slot.label,
        status: 'blocked',
        pendingCount: 0,
      };
    }

    const confirmed = hasConfirmedConflict(requests, dateStr, slot.time);
    if (confirmed) {
      return {
        time: slot.time,
        label: slot.label,
        status: 'confirmed',
        pendingCount: 0,
      };
    }

    const pendingCount = requests.filter(
      (r) =>
        ACTIVE_PENDING_STATUSES.includes(r.status) &&
        r.preferredDate === dateStr &&
        r.preferredTime === slot.time
    ).length;

    return {
      time: slot.time,
      label: slot.label,
      status: pendingCount > 0 ? 'pending' : 'available',
      pendingCount,
    };
  });
}

export interface TransitionResult {
  ok: boolean;
  error?: string;
  updatedRequests?: AppointmentRequest[];
}

export function applyStatusTransition(
  requests: AppointmentRequest[],
  requestId: string,
  nextStatus: AppointmentStatus,
  actorRole: DashboardRole,
  nowIso: string,
  options?: {
    operationalNote?: string;
    intakeSummaryNote?: string;
    proposedDate?: string;
    proposedTime?: string;
  }
): TransitionResult {
  const target = requests.find((r) => r.id === requestId);
  if (!target) {
    return { ok: false, error: 'Appointment request not found.' };
  }

  // Prevent overlapping confirmed appointments
  if (nextStatus === 'Confirmed') {
    const effectiveDate = target.preferredDate;
    const effectiveTime = target.preferredTime;
    const conflict = hasConfirmedConflict(requests, effectiveDate, effectiveTime, requestId);
    if (conflict) {
      return {
        ok: false,
        error: `Conflict detected: ${conflict.clientName} already has a confirmed appointment on ${formatDisplayDate(effectiveDate)} at ${formatTimeLabel(effectiveTime)}. Please propose an alternative time or reschedule the existing session first.`,
      };
    }
  }

  if (nextStatus === 'Alternative Proposed') {
    if (!options?.proposedDate || !options?.proposedTime) {
      return {
        ok: false,
        error: 'Please select both a proposed date and time.',
      };
    }
    const conflict = hasConfirmedConflict(
      requests,
      options.proposedDate,
      options.proposedTime,
      requestId
    );
    if (conflict) {
      return {
        ok: false,
        error: `Cannot propose ${formatDisplayDate(options.proposedDate)} at ${formatTimeLabel(options.proposedTime)} because a confirmed appointment already exists at that time.`,
      };
    }
  }

  const actionLabel =
    nextStatus === 'Alternative Proposed' && options?.proposedDate && options?.proposedTime
      ? `Proposed alternative: ${formatDisplayDate(options.proposedDate)} at ${formatTimeLabel(options.proposedTime)}`
      : `Status updated to ${nextStatus}`;

  const updatedRequests = requests.map((req) => {
    if (req.id !== requestId) return req;
    return {
      ...req,
      status: nextStatus,
      proposedDate:
        nextStatus === 'Alternative Proposed' ? options?.proposedDate : req.proposedDate,
      proposedTime:
        nextStatus === 'Alternative Proposed' ? options?.proposedTime : req.proposedTime,
      operationalNote:
        options?.operationalNote !== undefined ? options.operationalNote : req.operationalNote,
      intakeSummaryNote:
        actorRole === 'psychologist' && options?.intakeSummaryNote !== undefined
          ? options.intakeSummaryNote
          : req.intakeSummaryNote,
      updatedAt: nowIso,
      history: [
        {
          id: `hist_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          timestamp: nowIso,
          actorRole,
          action: actionLabel,
          note: options?.operationalNote,
        },
        ...req.history,
      ],
    };
  });

  return { ok: true, updatedRequests };
}

export interface RolePermissions {
  canViewClinicalNotes: boolean;
  canManageAvailability: boolean;
  canConfirmOrDecline: boolean;
  canProposeAlternative: boolean;
  canEditOperationalNotes: boolean;
  roleTitle: string;
  roleSummary: string;
}

export function getRolePermissions(role: DashboardRole): RolePermissions {
  if (role === 'psychologist') {
    return {
      canViewClinicalNotes: true,
      canManageAvailability: true,
      canConfirmOrDecline: true,
      canProposeAlternative: true,
      canEditOperationalNotes: true,
      roleTitle: 'Psychologist',
      roleSummary:
        'Full access to schedule availability, confirm or decline requests, and review authorized consultation intake notes.',
    };
  }
  return {
    canViewClinicalNotes: false,
    canManageAvailability: false,
    canConfirmOrDecline: true,
    canProposeAlternative: true,
    canEditOperationalNotes: true,
    roleTitle: 'Administrator',
    roleSummary:
      'Coordinates appointment requests, proposes alternative times, and updates operational scheduling status. Clinical preparation notes remain restricted to the psychologist.',
  };
}
