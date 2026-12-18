import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, MapPin, Video } from 'lucide-react';
import {
  AppointmentRequest,
  DashboardRole,
  DayAvailability,
} from '../../types/mindcare';
import {
  ACTIVE_PENDING_STATUSES,
  STANDARD_DEMO_SLOTS,
  formatDisplayDate,
  formatTimeLabel,
  generateMonthCalendar,
  getRolePermissions,
} from '../../utils/bookingLogic';
import { StatusLabel } from '../ui/StatusLabel';
import { Button } from '../ui/Button';

interface SharedCalendarProps {
  requests: AppointmentRequest[];
  availabilityOverrides: Record<string, DayAvailability>;
  role: DashboardRole;
  referenceTodayStr: string;
  onToggleSlotAvailability: (dateStr: string, time: string) => void;
  onInspectRequest: (req: AppointmentRequest) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const SharedCalendar: React.FC<SharedCalendarProps> = ({
  requests,
  availabilityOverrides,
  role,
  referenceTodayStr,
  onToggleSlotAvailability,
  onInspectRequest,
}) => {
  const [selectedDate, setSelectedDate] = useState(referenceTodayStr);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>(() => {
    const [y, m] = referenceTodayStr.split('-').map(Number);
    return { year: y || 2026, month: (m || 12) - 1 };
  });

  const permissions = getRolePermissions(role);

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

  const shiftMonth = (delta: number) => {
    setViewMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const dayBreakdown = useMemo(() => {
    const override = availabilityOverrides[selectedDate];
    return STANDARD_DEMO_SLOTS.map((slot) => {
      const confirmed = requests.find(
        (r) =>
          r.status === 'Confirmed' &&
          r.preferredDate === selectedDate &&
          r.preferredTime === slot.time
      );
      const pending = requests.filter(
        (r) =>
          ACTIVE_PENDING_STATUSES.includes(r.status) &&
          r.preferredDate === selectedDate &&
          r.preferredTime === slot.time
      );
      const isBlocked = override?.blockedSlots.includes(slot.time) ?? false;
      return {
        ...slot,
        confirmed,
        pending,
        isBlocked,
      };
    });
  }, [selectedDate, requests, availabilityOverrides]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Shared Month Grid */}
      <div className="lg:col-span-7 bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#BDD0BF]/35">
          <div>
            <h2 className="font-sans font-semibold text-lg sm:text-xl text-[#1E352B]">
              Shared Practitioner Calendar
            </h2>
            <p className="text-xs text-[#1E352B]/65 mt-0.5">
              One unified schedule shared by the Psychologist and Administrator
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#BDD0BF]/55 text-[#1E352B] hover:bg-[#EEF3EE] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-sans font-semibold text-sm sm:text-base text-[#1E352B] min-w-[130px] text-center">
              {monthTitle}
            </span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#BDD0BF]/55 text-[#1E352B] hover:bg-[#EEF3EE] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-5 py-3 text-xs text-[#1E352B]/75 border-b border-[#BDD0BF]/30 mb-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#1F4336]" aria-hidden="true" />
            Confirmed Online
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#1E352B]" aria-hidden="true" />
            Confirmed In-Person
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-xs border border-dashed border-[#7C4A15] bg-[#FDF6EC]"
              aria-hidden="true"
            />
            Pending Request
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
          {WEEKDAYS.map((d) => (
            <div
              key={d}
              className="text-[11px] font-semibold uppercase tracking-wider text-[#1E352B]/55 py-1"
            >
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {calendarCells.map((cell) => {
            const isSelected = selectedDate === cell.dateStr;
            const dayReqs = requests.filter((r) => r.preferredDate === cell.dateStr);
            const confirmedOnline = dayReqs.filter(
              (r) => r.status === 'Confirmed' && r.consultationType === 'online'
            ).length;
            const confirmedInPerson = dayReqs.filter(
              (r) => r.status === 'Confirmed' && r.consultationType === 'in_person'
            ).length;
            const pendingCount = dayReqs.filter((r) =>
              ACTIVE_PENDING_STATUSES.includes(r.status)
            ).length;

            return (
              <button
                key={cell.dateStr}
                type="button"
                onClick={() => setSelectedDate(cell.dateStr)}
                aria-label={`Select ${formatDisplayDate(cell.dateStr)} (${confirmedOnline} online, ${confirmedInPerson} in-person, ${pendingCount} pending)`}
                aria-pressed={isSelected}
                className={`min-h-[68px] p-1.5 rounded-lg border text-left flex flex-col justify-between transition-colors cursor-pointer ${
                  !cell.isCurrentMonth
                    ? 'opacity-40 border-transparent bg-[#EEF3EE]/50'
                    : isSelected
                    ? 'border-[#1F4336] bg-[#D8E5D9]/50 ring-1 ring-[#1F4336]'
                    : 'border-[#BDD0BF]/40 bg-[#FFFFFF] hover:bg-[#EEF3EE]'
                }`}
              >
                <span className="text-xs font-medium text-[#1E352B] tabular-nums">
                  {cell.dayNumber}
                </span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {confirmedOnline > 0 && (
                    <span className="px-1 py-0.5 rounded-xs bg-[#1F4336] text-[#FFFFFF] text-[10px] leading-none tabular-nums">
                      {confirmedOnline} On
                    </span>
                  )}
                  {confirmedInPerson > 0 && (
                    <span className="px-1 py-0.5 rounded-xs bg-[#1E352B] text-[#FFFFFF] text-[10px] leading-none tabular-nums">
                      {confirmedInPerson} IP
                    </span>
                  )}
                  {pendingCount > 0 && (
                    <span className="px-1 py-0.5 rounded-xs border border-dashed border-[#7C4A15] bg-[#FDF6EC] text-[#7C4A15] text-[10px] leading-none tabular-nums">
                      {pendingCount} P
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Schedule & Availability */}
      <div className="lg:col-span-5 bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-6 space-y-5">
        <div className="pb-4 border-b border-[#BDD0BF]/35">
          <h3 className="font-sans font-semibold text-lg sm:text-xl text-[#1E352B]">
            {formatDisplayDate(selectedDate)}
          </h3>
          <p className="text-xs text-[#1E352B]/70 mt-1 flex items-center gap-1.5">
            {permissions.canManageAvailability ? (
              <span>Psychologist view: you can block or open unconfirmed slots below.</span>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-[#6F8F7D]" aria-hidden="true" />
                <span>Administrator view: availability slots are controlled by the psychologist.</span>
              </>
            )}
          </p>
        </div>

        <div className="space-y-3">
          {dayBreakdown.map((slot) => (
            <div
              key={slot.time}
              className={`rounded-lg border p-3.5 space-y-2 ${
                slot.confirmed
                  ? 'border-[#1F4336]/50 bg-[#D8E5D9]/30'
                  : slot.isBlocked
                  ? 'border-[#BDD0BF]/40 bg-[#EEF3EE]'
                  : 'border-[#BDD0BF]/50 bg-[#FFFFFF]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-sm font-medium text-[#1E352B] tabular-nums">
                  {formatTimeLabel(slot.time)}
                </span>

                {slot.confirmed ? (
                  <StatusLabel status="Confirmed" />
                ) : slot.isBlocked ? (
                  <span className="text-xs font-medium text-[#1E352B]/60">
                    Blocked / Unavailable
                  </span>
                ) : (
                  <span className="text-xs font-medium text-[#1F4336]">
                    Available
                  </span>
                )}
              </div>

              {slot.confirmed && (
                <div className="flex items-center justify-between gap-3 pt-1 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-[#1E352B] truncate">
                      {slot.confirmed.clientName}
                    </p>
                    <p className="text-xs text-[#1E352B]/70 inline-flex items-center gap-1">
                      {slot.confirmed.consultationType === 'online' ? (
                        <Video className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {slot.confirmed.consultationType === 'online'
                          ? 'Google Meet'
                          : 'In-Person Visit'}
                      </span>
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onInspectRequest(slot.confirmed!)}
                  >
                    Details
                  </Button>
                </div>
              )}

              {slot.pending.length > 0 && (
                <div className="pt-1 space-y-2">
                  {slot.pending.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 bg-[#FDF6EC]/80 border border-dashed border-[#E6C79C] rounded-md px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-medium text-[#1E352B] truncate block">
                          {p.clientName} ({p.status})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onInspectRequest(p)}
                        className="font-medium text-[#1F4336] hover:underline cursor-pointer shrink-0"
                      >
                        Review
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {permissions.canManageAvailability && !slot.confirmed && (
                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onToggleSlotAvailability(selectedDate, slot.time)}
                    className="text-xs font-medium text-[#1F4336] hover:underline cursor-pointer"
                  >
                    {slot.isBlocked ? 'Mark slot open' : 'Block slot'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
