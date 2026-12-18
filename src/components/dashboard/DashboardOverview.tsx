import React, { useMemo } from 'react';
import { Calendar, Clock, MapPin, Video } from 'lucide-react';
import { AppointmentRequest, DashboardRole } from '../../types/mindcare';
import {
  ACTIVE_PENDING_STATUSES,
  formatDisplayDate,
  formatTimeLabel,
} from '../../utils/bookingLogic';
import { StatusLabel } from '../ui/StatusLabel';
import { Button } from '../ui/Button';

interface DashboardOverviewProps {
  requests: AppointmentRequest[];
  role: DashboardRole;
  referenceTodayStr: string;
  onInspectRequest: (req: AppointmentRequest) => void;
  onOpenRequestsTab: () => void;
  onOpenCalendarTab: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  requests,
  role,
  referenceTodayStr,
  onInspectRequest,
  onOpenRequestsTab,
  onOpenCalendarTab,
}) => {
  const metrics = useMemo(() => {
    const pending = requests.filter((r) => ACTIVE_PENDING_STATUSES.includes(r.status));
    const confirmedUpcoming = requests.filter(
      (r) => r.status === 'Confirmed' && r.preferredDate >= referenceTodayStr
    );
    const todaysConfirmed = requests
      .filter((r) => r.status === 'Confirmed' && r.preferredDate === referenceTodayStr)
      .sort((a, b) => a.preferredTime.localeCompare(b.preferredTime));
    const alternativeProposed = requests.filter(
      (r) => r.status === 'Alternative Proposed'
    );

    return {
      pendingCount: pending.length,
      upcomingCount: confirmedUpcoming.length,
      todayCount: todaysConfirmed.length,
      alternativeCount: alternativeProposed.length,
      todaysConfirmed,
      pendingQueue: pending.slice(0, 4),
    };
  }, [requests, referenceTodayStr]);

  const recentUpdates = useMemo(() => {
    return [...requests]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 5);
  }, [requests]);

  return (
    <div className="space-y-8">
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-5">
          <p className="text-xs font-medium text-[#1E352B]/65">Pending Requests</p>
          <p className="mt-2 font-sans font-semibold text-3xl text-[#1E352B] tabular-nums">
            {metrics.pendingCount}
          </p>
          <p className="mt-1 text-xs text-[#1F4336]">Awaiting review or reply</p>
        </div>

        <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-5">
          <p className="text-xs font-medium text-[#1E352B]/65">Upcoming Confirmed</p>
          <p className="mt-2 font-sans font-semibold text-3xl text-[#1E352B] tabular-nums">
            {metrics.upcomingCount}
          </p>
          <p className="mt-1 text-xs text-[#1E352B]/65">Single-practitioner calendar</p>
        </div>

        <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-5">
          <p className="text-xs font-medium text-[#1E352B]/65">Today&apos;s Schedule</p>
          <p className="mt-2 font-sans font-semibold text-3xl text-[#1E352B] tabular-nums">
            {metrics.todayCount}
          </p>
          <p className="mt-1 text-xs text-[#1E352B]/65 tabular-nums">
            {formatDisplayDate(referenceTodayStr)}
          </p>
        </div>

        <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-5">
          <p className="text-xs font-medium text-[#1E352B]/65">Alternative Proposed</p>
          <p className="mt-2 font-sans font-semibold text-3xl text-[#1E352B] tabular-nums">
            {metrics.alternativeCount}
          </p>
          <p className="mt-1 text-xs text-[#1E352B]/65">Awaiting client confirmation</p>
        </div>
      </div>

      {/* Main Split: Today's Schedule & Pending Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Confirmed Schedule */}
        <section className="lg:col-span-6 bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#BDD0BF]/35">
              <div>
                <h2 className="font-sans font-semibold text-lg sm:text-xl text-[#1E352B]">
                  Today&apos;s Schedule
                </h2>
                <p className="text-xs text-[#1E352B]/65 mt-0.5">
                  Confirmed sessions for {formatDisplayDate(referenceTodayStr)}
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={onOpenCalendarTab}>
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Shared Calendar</span>
              </Button>
            </div>

            {metrics.todaysConfirmed.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#1E352B]/65">
                No confirmed consultations scheduled for today.
              </div>
            ) : (
              <ul className="divide-y divide-[#BDD0BF]/30 mt-2">
                {metrics.todaysConfirmed.map((item) => (
                  <li key={item.id} className="py-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#1F4336] font-medium tabular-nums">
                        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{formatTimeLabel(item.preferredTime)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          {item.consultationType === 'online' ? (
                            <Video className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          {item.consultationType === 'online' ? 'Google Meet' : 'In-Person'}
                        </span>
                      </div>
                      <p className="mt-1 font-medium text-[#1E352B] truncate">
                        {item.clientName}
                      </p>
                      <p className="text-xs text-[#1E352B]/65 truncate">
                        {role === 'psychologist' && item.intakeSummaryNote
                          ? item.intakeSummaryNote
                          : item.operationalNote || 'Ready for session'}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onInspectRequest(item)}
                    >
                      View
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Pending Requests Queue */}
        <section className="lg:col-span-6 bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#BDD0BF]/35">
              <div>
                <h2 className="font-sans font-semibold text-lg sm:text-xl text-[#1E352B]">
                  Requests Needing Attention
                </h2>
                <p className="text-xs text-[#1E352B]/65 mt-0.5">
                  Review, confirm, or propose an alternative schedule
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={onOpenRequestsTab}>
                All Requests
              </Button>
            </div>

            {metrics.pendingQueue.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#1E352B]/65">
                All appointment requests have been resolved.
              </div>
            ) : (
              <ul className="divide-y divide-[#BDD0BF]/30 mt-2">
                {metrics.pendingQueue.map((req) => (
                  <li key={req.id} className="py-4 flex items-center justify-between gap-4">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-[#1E352B] truncate">
                          {req.clientName}
                        </span>
                        <StatusLabel status={req.status} />
                      </div>
                      <p className="text-xs text-[#1E352B]/70 tabular-nums">
                        {formatDisplayDate(req.preferredDate)} · {formatTimeLabel(req.preferredTime)} ·{' '}
                        {req.consultationType === 'online' ? 'Online' : 'In-Person'}
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onInspectRequest(req)}
                    >
                      Review
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* Recent Updates */}
      <section className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50 p-6">
        <h2 className="font-sans font-semibold text-lg sm:text-xl text-[#1E352B] pb-4 border-b border-[#BDD0BF]/35">
          Recent Activity
        </h2>
        <ul className="divide-y divide-[#BDD0BF]/30 mt-1">
          {recentUpdates.map((req) => {
            const latest = req.history[0];
            return (
              <li
                key={req.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[#1F4336] tabular-nums">
                    {req.referenceCode}
                  </span>
                  <span className="font-medium text-[#1E352B]">{req.clientName}</span>
                  <span className="text-[#1E352B]/65">—</span>
                  <span className="text-[#1E352B]/80">
                    {latest ? latest.action : `Status: ${req.status}`}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <StatusLabel status={req.status} />
                  <button
                    type="button"
                    onClick={() => onInspectRequest(req)}
                    className="text-xs font-medium text-[#1F4336] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Open
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
