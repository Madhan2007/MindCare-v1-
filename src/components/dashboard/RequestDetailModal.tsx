import React, { useEffect, useState } from 'react';
import { AlertCircle, CalendarClock, CheckCircle2, Lock, XCircle } from 'lucide-react';
import {
  AppointmentRequest,
  AppointmentStatus,
  DashboardRole,
  DayAvailability,
} from '../../types/mindcare';
import {
  formatDisplayDate,
  formatTimeLabel,
  getDaySlotsWithStatus,
  getRolePermissions,
  hasConfirmedConflict,
} from '../../utils/bookingLogic';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { StatusLabel } from '../ui/StatusLabel';

interface RequestDetailModalProps {
  request: AppointmentRequest | null;
  allRequests: AppointmentRequest[];
  availabilityOverrides: Record<string, DayAvailability>;
  role: DashboardRole;
  onClose: () => void;
  onApplyTransition: (
    requestId: string,
    nextStatus: AppointmentStatus,
    options?: {
      operationalNote?: string;
      intakeSummaryNote?: string;
      proposedDate?: string;
      proposedTime?: string;
    }
  ) => { ok: boolean; error?: string };
}

const ALL_STATUSES: AppointmentStatus[] = [
  'New',
  'Under Review',
  'Information Required',
  'Alternative Proposed',
  'Confirmed',
  'Declined',
  'Cancelled',
  'Completed',
];

export const RequestDetailModal: React.FC<RequestDetailModalProps> = ({
  request,
  allRequests,
  availabilityOverrides,
  role,
  onClose,
  onApplyTransition,
}) => {
  const [operationalNote, setOperationalNote] = useState('');
  const [intakeNote, setIntakeNote] = useState('');
  const [showProposeForm, setShowProposeForm] = useState(false);
  const [proposedDate, setProposedDate] = useState('');
  const [proposedTime, setProposedTime] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<AppointmentStatus>('New');

  useEffect(() => {
    if (!request) return;
    setOperationalNote(request.operationalNote ?? '');
    setIntakeNote(request.intakeSummaryNote ?? '');
    setProposedDate(request.proposedDate ?? request.preferredDate);
    setProposedTime(request.proposedTime ?? '10:30');
    setSelectedStatus(request.status);
    setShowProposeForm(false);
    setActionError(null);
  }, [request]);

  if (!request) return null;

  const permissions = getRolePermissions(role);
  const existingConflict = hasConfirmedConflict(
    allRequests,
    request.preferredDate,
    request.preferredTime,
    request.id
  );
  const proposedDaySlots = proposedDate
    ? getDaySlotsWithStatus(proposedDate, allRequests, availabilityOverrides)
    : [];

  const handleAction = (nextStatus: AppointmentStatus) => {
    setActionError(null);
    const res = onApplyTransition(request.id, nextStatus, {
      operationalNote,
      intakeSummaryNote: permissions.canViewClinicalNotes ? intakeNote : undefined,
      proposedDate: nextStatus === 'Alternative Proposed' ? proposedDate : undefined,
      proposedTime: nextStatus === 'Alternative Proposed' ? proposedTime : undefined,
    });
    if (!res.ok) {
      setActionError(res.error ?? 'Unable to update request status.');
      return;
    }
    onClose();
  };

  return (
    <Modal
      isOpen={Boolean(request)}
      onClose={onClose}
      title={request.clientName}
      subtitle={`${request.referenceCode} · Requested ${formatDisplayDate(request.preferredDate)} at ${formatTimeLabel(request.preferredTime)}`}
    >
      <div className="space-y-6">
        {/* Status & Summary Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#BDD0BF]/35">
          <div className="flex items-center gap-2.5">
            <StatusLabel status={request.status} />
            <span className="text-xs text-[#1E352B]/70">
              {request.consultationType === 'online'
                ? 'Online Consultation (Google Meet)'
                : 'In-Person Appointment'}
            </span>
          </div>
          <div className="text-xs text-[#1E352B]/70">
            Contact: <strong className="text-[#1E352B]">{request.contactEmail || request.contactPhone}</strong> ({request.preferredCommunication})
          </div>
        </div>

        {/* Conflict Warning if confirming this exact slot would overlap */}
        {existingConflict && request.status !== 'Confirmed' && (
          <div
            role="alert"
            className="bg-[#FDF6EC] border border-[#E6C79C] rounded-lg p-4 text-sm text-[#7C4A15] flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Schedule overlap notice</p>
              <p className="mt-0.5 leading-relaxed">
                {existingConflict.clientName} already has a confirmed appointment on{' '}
                {formatDisplayDate(request.preferredDate)} at{' '}
                {formatTimeLabel(request.preferredTime)}. Propose an alternative time before confirming.
              </p>
            </div>
          </div>
        )}

        {/* Client Optional Message */}
        {request.clientMessage && (
          <div className="bg-[#EEF3EE] rounded-lg border border-[#BDD0BF]/45 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F4336] mb-1">
              Client Message
            </p>
            <p className="text-sm text-[#1E352B]/85 leading-relaxed">
              {request.clientMessage}
            </p>
          </div>
        )}

        {/* Alternative Proposed Banner */}
        {request.status === 'Alternative Proposed' && request.proposedDate && request.proposedTime && (
          <div className="bg-[#EDF5F8] border border-[#B6D4E0] rounded-lg p-4 text-sm text-[#1E4A5F]">
            <p className="font-semibold">Alternative Schedule Proposed</p>
            <p className="mt-0.5 tabular-nums">
              {formatDisplayDate(request.proposedDate)} at {formatTimeLabel(request.proposedTime)}
            </p>
          </div>
        )}

        {/* Operational Coordination Notes (Shared) */}
        <div>
          <label
            htmlFor="operational-note-input"
            className="block text-xs font-semibold uppercase tracking-wider text-[#1F4336] mb-1.5"
          >
            Operational &amp; Scheduling Coordination Note
          </label>
          <textarea
            id="operational-note-input"
            rows={2}
            value={operationalNote}
            onChange={(e) => setOperationalNote(e.target.value)}
            placeholder="e.g., Google Meet link ready, or waiting for client WhatsApp reply..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#BDD0BF] bg-[#FFFFFF] text-sm text-[#1E352B] focus:border-[#1F4336] focus:outline-none"
          />
        </div>

        {/* Psychologist-only Clinical Intake Note */}
        <div className="rounded-lg border border-[#BDD0BF]/45 p-4 bg-[#EEF3EE]/60">
          <div className="flex items-center justify-between gap-2 mb-2">
            <label
              htmlFor="clinical-note-input"
              className="text-xs font-semibold uppercase tracking-wider text-[#1E352B] flex items-center gap-1.5"
            >
              {!permissions.canViewClinicalNotes && (
                <Lock className="w-3.5 h-3.5 text-[#6F8F7D]" aria-hidden="true" />
              )}
              <span>Authorized Psychologist Preparation Note</span>
            </label>
            <span className="text-[11px] text-[#1E352B]/60">
              {permissions.canViewClinicalNotes ? 'Psychologist Access' : 'Restricted'}
            </span>
          </div>

          {permissions.canViewClinicalNotes ? (
            <textarea
              id="clinical-note-input"
              rows={2}
              value={intakeNote}
              onChange={(e) => setIntakeNote(e.target.value)}
              placeholder="Private preparation note visible only to the psychologist..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#BDD0BF] bg-[#FFFFFF] text-sm text-[#1E352B] focus:border-[#1F4336] focus:outline-none"
            />
          ) : (
            <p className="text-xs text-[#1E352B]/70 leading-relaxed">
              Administrators coordinate scheduling and communication only. Clinical preparation notes are restricted to the psychologist role.
            </p>
          )}
        </div>

        {/* Propose Alternative Time Panel */}
        {showProposeForm && (
          <div className="rounded-xl border border-[#6F8F7D] bg-[#D8E5D9]/30 p-4 space-y-4">
            <h4 className="font-sans font-semibold text-base sm:text-lg text-[#1E352B]">
              Propose Alternative Date &amp; Time
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="propose-date-input"
                  className="block text-xs font-medium text-[#1E352B] mb-1"
                >
                  Proposed Date
                </label>
                <input
                  id="propose-date-input"
                  type="date"
                  value={proposedDate}
                  onChange={(e) => setProposedDate(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#BDD0BF] bg-[#FFFFFF] text-sm text-[#1E352B]"
                />
              </div>
              <div>
                <label
                  htmlFor="propose-time-select"
                  className="block text-xs font-medium text-[#1E352B] mb-1"
                >
                  Proposed Time Slot
                </label>
                <select
                  id="propose-time-select"
                  value={proposedTime}
                  onChange={(e) => setProposedTime(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#BDD0BF] bg-[#FFFFFF] text-sm text-[#1E352B]"
                >
                  {proposedDaySlots.map((slot) => (
                    <option
                      key={slot.time}
                      value={slot.time}
                      disabled={slot.status === 'confirmed' || slot.status === 'blocked'}
                    >
                      {slot.label}
                      {slot.status === 'confirmed'
                        ? ' (Confirmed — Occupied)'
                        : slot.status === 'blocked'
                        ? ' (Unavailable)'
                        : ' (Open)'}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setShowProposeForm(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleAction('Alternative Proposed')}
              >
                Send Alternative Proposal
              </Button>
            </div>
          </div>
        )}

        {actionError && (
          <div
            role="alert"
            className="bg-[#FDF2F2] border border-[#E6BABA] rounded-lg p-3.5 text-sm text-[#8B2E2E] flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{actionError}</span>
          </div>
        )}

        {/* Primary Action Bar */}
        <div className="pt-2 border-t border-[#BDD0BF]/40 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="primary"
              size="md"
              onClick={() => handleAction('Confirmed')}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Confirm Appointment</span>
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setShowProposeForm((prev) => !prev)}
            >
              <CalendarClock className="w-4 h-4" aria-hidden="true" />
              <span>Propose Alternative Time</span>
            </Button>
            <Button
              variant="danger"
              size="md"
              onClick={() => handleAction('Declined')}
            >
              <XCircle className="w-4 h-4" aria-hidden="true" />
              <span>Decline</span>
            </Button>
          </div>

          {/* Direct Status Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#BDD0BF]/30">
            <div className="flex items-center gap-2">
              <label
                htmlFor="manual-status-select"
                className="text-xs font-medium text-[#1E352B]/75 whitespace-nowrap"
              >
                Update status to:
              </label>
              <select
                id="manual-status-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as AppointmentStatus)}
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#BDD0BF] bg-[#FFFFFF] text-xs font-medium text-[#1E352B]"
              >
                {ALL_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleAction(selectedStatus)}
            >
              Save Status &amp; Notes
            </Button>
          </div>
        </div>

        {/* History Log */}
        {request.history.length > 0 && (
          <div className="pt-4 border-t border-[#BDD0BF]/35">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1E352B]/65 mb-2.5">
              Request Timeline
            </h4>
            <ul className="space-y-2 text-xs text-[#1E352B]/75">
              {request.history.map((entry) => (
                <li key={entry.id} className="flex flex-wrap items-baseline gap-2">
                  <span className="font-mono text-[11px] text-[#1E352B]/55 tabular-nums">
                    {entry.timestamp.slice(0, 10)}
                  </span>
                  <span className="capitalize font-medium text-[#1F4336]">
                    {entry.actorRole}:
                  </span>
                  <span>{entry.action}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Modal>
  );
};
