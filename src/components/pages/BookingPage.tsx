import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Video,
} from 'lucide-react';
import {
  AppointmentRequest,
  BookingDraft,
  BookingValidationErrors,
  CommunicationMethod,
  ConsultationType,
  DayAvailability,
  PageRoute,
} from '../../types/mindcare';
import {
  formatDisplayDate,
  formatTimeLabel,
  generateMonthCalendar,
  getDaySlotsWithStatus,
  validateContactStep,
} from '../../utils/bookingLogic';
import { Button } from '../ui/Button';
import FoldSend from '../ui/FoldSend';

interface BookingPageProps {
  initialType?: ConsultationType | null;
  requests: AppointmentRequest[];
  availabilityOverrides: Record<string, DayAvailability>;
  referenceTodayStr: string;
  onSubmitRequest: (draft: BookingDraft) => AppointmentRequest;
  onNavigate: (page: PageRoute) => void;
}

const STEP_LABELS = [
  'Consultation Type',
  'Preferred Schedule',
  'Contact Details',
  'Review Request',
  'Confirmation',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const BookingPage: React.FC<BookingPageProps> = ({
  initialType = null,
  requests,
  availabilityOverrides,
  referenceTodayStr,
  onSubmitRequest,
  onNavigate,
}) => {
  const [step, setStep] = useState<number>(initialType ? 2 : 1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [step]);
  const [draft, setDraft] = useState<BookingDraft>({
    consultationType: initialType ?? null,
    preferredDate: '2026-12-18',
    preferredTime: '',
    fullName: '',
    contactInfo: '',
    preferredCommunication: 'email',
    optionalMessage: '',
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<AppointmentRequest | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    };
  }, []);

  // Calendar view state (defaults to Dec 2026 matching referenceTodayStr)
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>(() => {
    const [y, m] = referenceTodayStr.split('-').map(Number);
    return { year: y || 2026, month: (m || 12) - 1 };
  });

  const calendarCells = useMemo(
    () => generateMonthCalendar(viewMonth.year, viewMonth.month, referenceTodayStr),
    [viewMonth, referenceTodayStr]
  );

  const monthTitle = useMemo(() => {
    return new Date(viewMonth.year, viewMonth.month, 1).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  }, [viewMonth]);

  const daySlots = useMemo(() => {
    if (!draft.preferredDate) return [];
    return getDaySlotsWithStatus(
      draft.preferredDate,
      requests,
      availabilityOverrides
    );
  }, [draft.preferredDate, requests, availabilityOverrides]);

  const handleSelectType = (type: ConsultationType) => {
    setDraft((prev) => ({ ...prev, consultationType: type }));
    setErrors((prev) => ({ ...prev, consultationType: undefined }));
  };

  const handleSelectDate = (dateStr: string) => {
    setDraft((prev) => ({
      ...prev,
      preferredDate: dateStr,
      preferredTime: '',
    }));
    setErrors((prev) => ({ ...prev, schedule: undefined }));
  };

  const handleNextFromStep1 = () => {
    if (!draft.consultationType) {
      setErrors({ consultationType: 'Please choose either online or in-person consultation.' });
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    if (!draft.preferredDate || !draft.preferredTime) {
      setErrors({ schedule: 'Please choose both a preferred date and time slot to continue.' });
      return;
    }
    setErrors({});
    setStep(3);
  };

  const handleNextFromStep3 = () => {
    const validation = validateContactStep(draft);
    if (validation.fullName || validation.contactInfo) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setStep(4);
  };

  const handleFinalSubmit = async () => {
    const validation = validateContactStep(draft);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      throw new Error('Please complete your contact details before submitting.');
    }
    setIsSubmitting(true);
    const created = onSubmitRequest(draft);
    setSubmittedRecord(created);
  };

  const handleSubmitAnimationComplete = () => {
    submitTimerRef.current = setTimeout(() => {
      setIsSubmitting(false);
      setStep(5);
    }, 650);
  };

  const shiftMonth = (delta: number) => {
    setViewMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  return (
    <div className="bg-[#EEF3EE] py-10 sm:py-16 min-h-[calc(100vh-160px)]">
      <div className="max-w-[880px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F4336] mb-2">
            Simple Appointment Request
          </p>
          <h1 className="font-serif font-normal text-[clamp(2.125rem,3.4vw,3.15rem)] text-[#1E352B] leading-[1.12] tracking-[-0.01em]">
            {step === 5
              ? 'Thank you for reaching out.'
              : 'Take your time—request a preferred consultation.'}
          </h1>
          {step < 5 && (
            <p className="mt-3 text-base sm:text-[1.0625rem] text-[#1E352B]/75 leading-[1.65] max-w-2xl">
              No account registration, detailed medical history, or online payment is needed here.
            </p>
          )}
        </div>

        {/* Progress Indicator */}
        {step < 5 && (
          <nav aria-label="Booking progress" className="mb-8">
            <ol className="grid grid-cols-4 gap-2 sm:gap-3">
              {STEP_LABELS.slice(0, 4).map((label, index) => {
                const stepNum = index + 1;
                const isDone = step > stepNum;
                const isCurrent = step === stepNum;
                return (
                  <li key={label} className="space-y-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-colors ${
                        isDone || isCurrent ? 'bg-[#1F4336]' : 'bg-[#BDD0BF]/45'
                      }`}
                    />
                    <p
                      className={`text-[11px] sm:text-xs font-medium truncate ${
                        isCurrent
                          ? 'text-[#1F4336]'
                          : isDone
                          ? 'text-[#1E352B]/80'
                          : 'text-[#1E352B]/50'
                      }`}
                    >
                      <span className="tabular-nums mr-1">{stepNum}.</span>
                      <span className="hidden sm:inline">{label}</span>
                      <span className="sm:hidden">{label.split(' ')[0]}</span>
                    </p>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {/* Main Step Surface */}
        <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-6 sm:p-9">
          {/* STEP 1: Consultation Type */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-sans font-semibold text-xl sm:text-2xl leading-snug text-[#1E352B]">
                  How would you prefer to meet?
                </h2>
                <p className="mt-1.5 text-sm text-[#1E352B]/75">
                  Choose the consultation format that feels most comfortable for you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleSelectType('online')}
                  aria-pressed={draft.consultationType === 'online'}
                  className={`text-left p-6 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-4 min-h-[160px] ${
                    draft.consultationType === 'online'
                      ? 'border-[#1F4336] bg-[#D8E5D9]/45 ring-1 ring-[#1F4336]'
                      : 'border-[#BDD0BF]/60 bg-[#FFFFFF] hover:border-[#6F8F7D] hover:bg-[#EEF3EE]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <Video className="w-6 h-6 text-[#1F4336] shrink-0" aria-hidden="true" />
                    {draft.consultationType === 'online' && (
                      <span className="w-6 h-6 rounded-full bg-[#1F4336] text-white inline-flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#1F4336]">
                      Online Consultation
                    </p>
                    <p className="mt-1 font-sans font-semibold text-lg sm:text-xl text-[#1E352B]">
                      Google Meet
                    </p>
                    <p className="mt-2 text-sm text-[#1E352B]/75 leading-relaxed">
                      Attend remotely from a quiet place of your choice. Meeting details are shared after confirmation.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectType('in_person')}
                  aria-pressed={draft.consultationType === 'in_person'}
                  className={`text-left p-6 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-4 min-h-[160px] ${
                    draft.consultationType === 'in_person'
                      ? 'border-[#1F4336] bg-[#D8E5D9]/45 ring-1 ring-[#1F4336]'
                      : 'border-[#BDD0BF]/60 bg-[#FFFFFF] hover:border-[#6F8F7D] hover:bg-[#EEF3EE]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <MapPin className="w-6 h-6 text-[#1F4336] shrink-0" aria-hidden="true" />
                    {draft.consultationType === 'in_person' && (
                      <span className="w-6 h-6 rounded-full bg-[#1F4336] text-white inline-flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#1F4336]">
                      In-Person Appointment
                    </p>
                    <p className="mt-1 font-sans font-semibold text-lg sm:text-xl text-[#1E352B]">
                      Scheduled clinic visit
                    </p>
                    <p className="mt-2 text-sm text-[#1E352B]/75 leading-relaxed">
                      Meet face-to-face by prior schedule. Exact location details are provided once verified and confirmed.
                    </p>
                  </div>
                </button>
              </div>

              {errors.consultationType && (
                <p role="alert" className="text-sm text-[#8B2E2E] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errors.consultationType}</span>
                </p>
              )}

              <div className="pt-4 border-t border-[#BDD0BF]/40 flex justify-end">
                <Button variant="primary" size="md" onClick={handleNextFromStep1}>
                  <span>Continue to Schedule</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: Preferred Date & Time */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-sans font-semibold text-xl sm:text-2xl leading-snug text-[#1E352B]">
                  Choose a preferred date and time
                </h2>
                <p className="mt-1.5 text-sm sm:text-[0.95rem] text-[#1E352B]/75 leading-relaxed">
                  Demonstration availability is shown below. Pending times remain open to request until another appointment is confirmed.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Calendar Picker */}
                <div className="md:col-span-7">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-sans font-semibold text-base sm:text-lg text-[#1E352B] flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4 text-[#1F4336]" aria-hidden="true" />
                      <span>{monthTitle}</span>
                    </h3>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => shiftMonth(-1)}
                        aria-label="Previous month"
                        className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#BDD0BF]/50 text-[#1E352B] hover:bg-[#EEF3EE] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => shiftMonth(1)}
                        aria-label="Next month"
                        className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#BDD0BF]/50 text-[#1E352B] hover:bg-[#EEF3EE] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
                    {WEEKDAYS.map((day) => (
                      <div
                        key={day}
                        className="text-[11px] font-semibold uppercase tracking-wider text-[#1E352B]/60 py-1.5"
                      >
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1.5">
                    {calendarCells.map((cell) => {
                      const isSelected = draft.preferredDate === cell.dateStr;
                      const disabled = !cell.isCurrentMonth || !cell.isBookableDay;
                      return (
                        <button
                          key={cell.dateStr}
                          type="button"
                          disabled={disabled}
                          aria-label={formatDisplayDate(cell.dateStr)}
                          aria-pressed={isSelected}
                          onClick={() => handleSelectDate(cell.dateStr)}
                          className={`min-h-[42px] rounded-lg text-sm font-medium tabular-nums transition-colors ${
                            !cell.isCurrentMonth
                              ? 'text-[#1E352B]/20 cursor-default'
                              : disabled
                              ? 'text-[#1E352B]/30 bg-[#EEF3EE] cursor-not-allowed'
                              : isSelected
                              ? 'bg-[#1F4336] text-[#FFFFFF] cursor-pointer'
                              : 'bg-[#FFFFFF] border border-[#BDD0BF]/45 text-[#1E352B] hover:bg-[#D8E5D9]/50 cursor-pointer'
                          }`}
                        >
                          {cell.dayNumber}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="md:col-span-5 flex flex-col">
                  <h3 className="font-sans font-semibold text-base sm:text-lg text-[#1E352B] flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-[#1F4336]" aria-hidden="true" />
                    <span>Preferred time</span>
                  </h3>
                  <p className="text-xs text-[#1E352B]/70 mb-4">
                    {draft.preferredDate
                      ? formatDisplayDate(draft.preferredDate)
                      : 'Select a date on the calendar'}
                  </p>

                  <div className="space-y-2.5">
                    {daySlots.map((slot) => {
                      const isUnavailable =
                        slot.status === 'confirmed' || slot.status === 'blocked';
                      const isSelected = draft.preferredTime === slot.time;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={isUnavailable}
                          aria-pressed={isSelected}
                          onClick={() => {
                            setDraft((prev) => ({ ...prev, preferredTime: slot.time }));
                            setErrors((prev) => ({ ...prev, schedule: undefined }));
                          }}
                          className={`w-full min-h-[46px] px-4 py-2.5 rounded-lg border text-sm font-medium flex items-center justify-between transition-colors ${
                            isUnavailable
                              ? 'bg-[#EEF3EE] border-[#BDD0BF]/30 text-[#1E352B]/35 cursor-not-allowed'
                              : isSelected
                              ? 'bg-[#1F4336] border-[#1F4336] text-[#FFFFFF] cursor-pointer'
                              : 'bg-[#FFFFFF] border-[#BDD0BF]/60 text-[#1E352B] hover:bg-[#D8E5D9]/45 cursor-pointer'
                          }`}
                        >
                          <span className="tabular-nums">{slot.label}</span>
                          <span className="text-xs font-normal">
                            {slot.status === 'confirmed'
                              ? 'Unavailable'
                              : slot.status === 'blocked'
                              ? 'Closed'
                              : isSelected
                              ? 'Selected'
                              : 'Open to request'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {errors.schedule && (
                <p role="alert" className="text-sm text-[#8B2E2E] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errors.schedule}</span>
                </p>
              )}

              <div className="pt-4 border-t border-[#BDD0BF]/40 flex items-center justify-between gap-4">
                <Button variant="ghost" size="md" onClick={() => setStep(1)}>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </Button>
                <Button variant="primary" size="md" onClick={handleNextFromStep2}>
                  <span>Continue to Contact Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: Contact Information */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-sans font-semibold text-xl sm:text-2xl leading-snug text-[#1E352B]">
                  How may our team reach you?
                </h2>
                <p className="mt-1.5 text-sm sm:text-[0.95rem] text-[#1E352B]/75 leading-relaxed">
                  We only ask for essentials so our team can respond to your request.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="booking-full-name"
                    className="block text-sm font-semibold text-[#1E352B] mb-1.5"
                  >
                    Full name <span className="text-[#8B2E2E]">*</span>
                  </label>
                  <input
                    id="booking-full-name"
                    type="text"
                    value={draft.fullName}
                    onChange={(e) => {
                      setDraft((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="e.g., Maria Santos"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-lg border border-[#BDD0BF] bg-[#FFFFFF] text-[#1E352B] text-base placeholder:text-[#1E352B]/40 focus:border-[#1F4336] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs text-[#8B2E2E]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-contact-info"
                    className="block text-sm font-semibold text-[#1E352B] mb-1.5"
                  >
                    Email address or mobile number <span className="text-[#8B2E2E]">*</span>
                  </label>
                  <input
                    id="booking-contact-info"
                    type="text"
                    value={draft.contactInfo}
                    onChange={(e) => {
                      setDraft((prev) => ({ ...prev, contactInfo: e.target.value }));
                      if (errors.contactInfo)
                        setErrors((prev) => ({ ...prev, contactInfo: undefined }));
                    }}
                    placeholder="e.g., maria@email.com or +63 917 000 0000"
                    aria-invalid={Boolean(errors.contactInfo)}
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-lg border border-[#BDD0BF] bg-[#FFFFFF] text-[#1E352B] text-base placeholder:text-[#1E352B]/40 focus:border-[#1F4336] focus:outline-none"
                  />
                  {errors.contactInfo && (
                    <p role="alert" className="mt-1.5 text-xs text-[#8B2E2E]">
                      {errors.contactInfo}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#1E352B] mb-2">
                    Preferred communication method
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {(
                      [
                        { value: 'email', label: 'Email' },
                        { value: 'phone', label: 'Phone Call' },
                        { value: 'whatsapp', label: 'WhatsApp' },
                      ] as { value: CommunicationMethod; label: string }[]
                    ).map((opt) => {
                      const active = draft.preferredCommunication === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              preferredCommunication: opt.value,
                            }))
                          }
                          className={`min-h-[44px] px-3 py-2 rounded-lg border text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#1F4336] border-[#1F4336] text-[#FFFFFF]'
                              : 'bg-[#FFFFFF] border-[#BDD0BF]/70 text-[#1E352B] hover:bg-[#EEF3EE]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-optional-note"
                    className="block text-sm font-semibold text-[#1E352B] mb-1.5"
                  >
                    Optional short message
                  </label>
                  <textarea
                    id="booking-optional-note"
                    rows={3}
                    value={draft.optionalMessage}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, optionalMessage: e.target.value }))
                    }
                    placeholder="Optional — share a scheduling preference or anything brief you feel comfortable mentioning."
                    className="w-full px-4 py-3 rounded-lg border border-[#BDD0BF] bg-[#FFFFFF] text-[#1E352B] text-sm sm:text-base placeholder:text-[#1E352B]/40 focus:border-[#1F4336] focus:outline-none"
                  />
                  <p className="mt-1.5 text-xs text-[#1E352B]/65">
                    You do not need to share medical history or personal details here.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#BDD0BF]/40 flex items-center justify-between gap-4">
                <Button variant="ghost" size="md" onClick={() => setStep(2)}>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </Button>
                <Button variant="primary" size="md" onClick={handleNextFromStep3}>
                  <span>Review Request</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 4: Review Request */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-sans font-semibold text-xl sm:text-2xl leading-snug text-[#1E352B]">
                  Review your appointment request
                </h2>
                <p className="mt-1.5 text-sm text-[#1E352B]/75">
                  Please check that everything looks right before sending your request.
                </p>
              </div>

              <div className="bg-[#EEF3EE] rounded-xl border border-[#BDD0BF]/50 divide-y divide-[#BDD0BF]/35 text-sm">
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-[#1E352B]/65">Consultation type</span>
                  <span className="font-medium text-[#1E352B]">
                    {draft.consultationType === 'online'
                      ? 'Online Consultation (Google Meet)'
                      : 'In-Person Appointment (Scheduled Clinic Visit)'}
                  </span>
                </div>
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-[#1E352B]/65">Preferred date &amp; time</span>
                  <span className="font-medium text-[#1E352B] tabular-nums">
                    {formatDisplayDate(draft.preferredDate)} · {formatTimeLabel(draft.preferredTime)}
                  </span>
                </div>
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-[#1E352B]/65">Name</span>
                  <span className="font-medium text-[#1E352B]">{draft.fullName}</span>
                </div>
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="text-[#1E352B]/65">Contact details</span>
                  <span className="font-medium text-[#1E352B]">
                    {draft.contactInfo} ({draft.preferredCommunication})
                  </span>
                </div>
                {draft.optionalMessage.trim() && (
                  <div className="p-4 sm:p-5 space-y-1">
                    <span className="text-[#1E352B]/65 block">Optional message</span>
                    <p className="text-[#1E352B] leading-relaxed">
                      {draft.optionalMessage}
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-[#D8E5D9]/55 rounded-xl border border-[#6F8F7D]/50 p-4 sm:p-5 text-sm text-[#1E352B] leading-relaxed">
                <p className="font-semibold text-[#1F4336]">
                  Important notice
                </p>
                <p className="mt-1">
                  Your preferred date and time are appointment requests, not confirmed bookings. Our team will review availability and contact you before anything is finalized.
                </p>
              </div>

              <div className="pt-4 border-t border-[#BDD0BF]/40 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4">
                <Button
                  variant="ghost"
                  size="md"
                  disabled={isSubmitting}
                  onClick={() => setStep(3)}
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to Edit</span>
                </Button>
                <div className="flex justify-end">
                  <FoldSend
                    onSend={handleFinalSubmit}
                    onSuccess={handleSubmitAnimationComplete}
                    onError={() => setIsSubmitting(false)}
                    label="Submit Appointment Request"
                    pendingLabel="Sending request"
                    successLabel="Request sent"
                    retryLabel="Try again"
                    background="#1F4336"
                    color="#FFFFFF"
                    successColor="#8cd8b6"
                    errorColor="#f29b91"
                    width={316}
                    height={52}
                    radius={10}
                    foldDuration={480}
                    flightDuration={570}
                    resetDelay={1700}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Acknowledgement */}
          {step === 5 && (
            <div className="py-4 sm:py-6 space-y-6 text-center max-w-lg mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#D8E5D9] text-[#1F4336] inline-flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>

              <div className="space-y-3">
                <h2 className="font-serif font-normal text-[clamp(1.85rem,3vw,2.35rem)] leading-[1.15] text-[#1E352B]">
                  Your request has been received.
                </h2>
                <p className="text-base text-[#1E352B]/80 leading-relaxed">
                  Thank you for reaching out to MindCare. Our team will review your preferred schedule and contact you about confirmation.
                </p>
              </div>

              {submittedRecord && (
                <div className="bg-[#EEF3EE] rounded-xl border border-[#BDD0BF]/50 p-5 text-left text-sm space-y-2">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#1E352B]/65">Request reference</span>
                    <span className="font-mono font-medium text-[#1F4336] tabular-nums">
                      {submittedRecord.referenceCode}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#1E352B]/65">Current status</span>
                    <span className="font-medium text-[#1E352B]">
                      Pending Review ({submittedRecord.status})
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#1E352B]/65">Preferred schedule</span>
                    <span className="font-medium text-[#1E352B] tabular-nums">
                      {formatDisplayDate(submittedRecord.preferredDate)} ·{' '}
                      {formatTimeLabel(submittedRecord.preferredTime)}
                    </span>
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button variant="primary" size="lg" onClick={() => onNavigate('home')}>
                  Return to Home
                </Button>
                <Button variant="outline" size="lg" onClick={() => onNavigate('dashboard')}>
                  View in Prototype Dashboard
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
