import { useEffect, useState } from 'react';
import {
  AppointmentRequest,
  AppointmentStatus,
  BookingDraft,
  ConsultationType,
  DashboardRole,
  DayAvailability,
  PageRoute,
  ResourceArticle,
} from './types/mindcare';
import {
  INITIAL_AVAILABILITY_OVERRIDES,
  INITIAL_DEMO_REQUESTS,
} from './data/mindcareData';
import { applyStatusTransition } from './utils/bookingLogic';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { PsychologistPage } from './components/pages/PsychologistPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { BookingPage } from './components/pages/BookingPage';
import { ResourcesPage } from './components/pages/ResourcesPage';
import { FaqPage } from './components/pages/FaqPage';
import { ContactPage } from './components/pages/ContactPage';
import { LegalPage } from './components/pages/LegalPage';
import { DashboardShell } from './components/dashboard/DashboardShell';

const STORAGE_REQUESTS_KEY = 'mindcare_demo_requests_v2';
const STORAGE_AVAILABILITY_KEY = 'mindcare_demo_availability_v2';
const REFERENCE_TODAY_STR = '2026-12-17';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const view = params.get('view') as PageRoute | null;
      if (view === 'dashboard' || view === 'book') return view;
    }
    return 'home';
  });

  const [bookingInitialType, setBookingInitialType] =
    useState<ConsultationType | null>(null);
  const [selectedArticle, setSelectedArticle] =
    useState<ResourceArticle | null>(null);
  const [dashboardRole, setDashboardRole] =
    useState<DashboardRole>('administrator');

  const [requests, setRequests] = useState<AppointmentRequest[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_REQUESTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore localStorage parse failures
    }
    return INITIAL_DEMO_REQUESTS;
  });

  const [availabilityOverrides, setAvailabilityOverrides] = useState<
    Record<string, DayAvailability>
  >(() => {
    try {
      const raw = localStorage.getItem(STORAGE_AVAILABILITY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_AVAILABILITY_OVERRIDES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REQUESTS_KEY, JSON.stringify(requests));
    } catch {
      // ignore storage quota failures
    }
  }, [requests]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_AVAILABILITY_KEY,
        JSON.stringify(availabilityOverrides)
      );
    } catch {
      // ignore
    }
  }, [availabilityOverrides]);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (page !== 'resources') {
      setSelectedArticle(null);
    }
    if (page !== 'book') {
      setBookingInitialType(null);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleStartBooking = (type?: ConsultationType) => {
    setBookingInitialType(type ?? null);
    setCurrentPage('book');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSubmitBookingRequest = (draft: BookingDraft): AppointmentRequest => {
    const nowIso = new Date().toISOString();
    const isEmail = draft.contactInfo.includes('@');
    const nextNumber = requests.length + 1;
    const newRecord: AppointmentRequest = {
      id: `req-${Date.now()}`,
      referenceCode: `MC-2612-${String(nextNumber).padStart(2, '0')}`,
      clientName: draft.fullName.trim(),
      contactEmail: isEmail ? draft.contactInfo.trim() : undefined,
      contactPhone: !isEmail ? draft.contactInfo.trim() : undefined,
      preferredCommunication: draft.preferredCommunication,
      consultationType: draft.consultationType ?? 'online',
      preferredDate: draft.preferredDate,
      preferredTime: draft.preferredTime,
      clientMessage: draft.optionalMessage.trim() || undefined,
      operationalNote: 'Submitted through public request form.',
      status: 'New',
      createdAt: nowIso,
      updatedAt: nowIso,
      history: [
        {
          id: `hist-${Date.now()}`,
          timestamp: nowIso,
          actorRole: 'client',
          action: 'Appointment request submitted',
        },
      ],
    };

    setRequests((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const handleApplyTransition = (
    requestId: string,
    nextStatus: AppointmentStatus,
    options?: {
      operationalNote?: string;
      intakeSummaryNote?: string;
      proposedDate?: string;
      proposedTime?: string;
    }
  ): { ok: boolean; error?: string } => {
    const result = applyStatusTransition(
      requests,
      requestId,
      nextStatus,
      dashboardRole,
      new Date().toISOString(),
      options
    );
    if (!result.ok || !result.updatedRequests) {
      return { ok: false, error: result.error };
    }
    setRequests(result.updatedRequests);
    return { ok: true };
  };

  const handleToggleSlotAvailability = (dateStr: string, time: string) => {
    setAvailabilityOverrides((prev) => {
      const current = prev[dateStr] ?? { date: dateStr, blockedSlots: [] };
      const exists = current.blockedSlots.includes(time);
      const nextBlocked = exists
        ? current.blockedSlots.filter((t) => t !== time)
        : [...current.blockedSlots, time];
      return {
        ...prev,
        [dateStr]: {
          ...current,
          blockedSlots: nextBlocked,
        },
      };
    });
  };

  if (currentPage === 'dashboard') {
    return (
      <DashboardShell
        requests={requests}
        availabilityOverrides={availabilityOverrides}
        referenceTodayStr={REFERENCE_TODAY_STR}
        onApplyTransition={handleApplyTransition}
        role={dashboardRole}
        onChangeRole={setDashboardRole}
        onToggleSlotAvailability={handleToggleSlotAvailability}
        onNavigate={navigate}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3EE] text-[#1E352B]">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className={`flex-1 ${currentPage === 'home' ? '' : 'pt-14 sm:pt-16'}`}>
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onStartBooking={handleStartBooking}
            onSelectArticle={(article) => setSelectedArticle(article)}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'psychologist' && (
          <PsychologistPage onNavigate={navigate} />
        )}
        {currentPage === 'services' && (
          <ServicesPage
            onStartBooking={handleStartBooking}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'book' && (
          <BookingPage
            key={bookingInitialType ?? 'default'}
            initialType={bookingInitialType}
            requests={requests}
            availabilityOverrides={availabilityOverrides}
            referenceTodayStr={REFERENCE_TODAY_STR}
            onSubmitRequest={handleSubmitBookingRequest}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'resources' && (
          <ResourcesPage
            selectedArticle={selectedArticle}
            onSelectArticle={setSelectedArticle}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'faq' && <FaqPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage onNavigate={navigate} />}
        {currentPage === 'privacy' && (
          <LegalPage mode="privacy" onNavigate={navigate} />
        )}
        {currentPage === 'terms' && (
          <LegalPage mode="terms" onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
