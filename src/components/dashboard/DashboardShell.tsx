import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Inbox,
  LayoutDashboard,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  AppointmentRequest,
  AppointmentStatus,
  DashboardRole,
  DayAvailability,
  PageRoute,
} from '../../types/mindcare';
import { getRolePermissions } from '../../utils/bookingLogic';
import { DashboardOverview } from './DashboardOverview';
import { RequestsTable } from './RequestsTable';
import { SharedCalendar } from './SharedCalendar';
import { RequestDetailModal } from './RequestDetailModal';

interface DashboardShellProps {
  requests: AppointmentRequest[];
  availabilityOverrides: Record<string, DayAvailability>;
  referenceTodayStr: string;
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
  role: DashboardRole;
  onChangeRole: (role: DashboardRole) => void;
  onToggleSlotAvailability: (dateStr: string, time: string) => void;
  onNavigate: (page: PageRoute) => void;
}

type DashboardTab = 'overview' | 'requests' | 'calendar';

export const DashboardShell: React.FC<DashboardShellProps> = ({
  requests,
  availabilityOverrides,
  referenceTodayStr,
  onApplyTransition,
  role,
  onChangeRole,
  onToggleSlotAvailability,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [inspectedRequestId, setInspectedRequestId] = useState<string | null>(null);

  const permissions = getRolePermissions(role);
  const inspectedRequest =
    requests.find((r) => r.id === inspectedRequestId) ?? null;

  return (
    <div className="min-h-screen bg-[#EEF3EE] text-[#1E352B] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-[264px] shrink-0 bg-[#FFFFFF] border-b lg:border-b-0 lg:border-r border-[#BDD0BF]/45 p-5 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between lg:block">
            <div>
              <span className="font-serif text-2xl text-[#1E352B] block">
                MindCare
              </span>
              <span className="text-xs text-[#1E352B]/65">
                Practice Management Prototype
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium text-[#1F4336] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Public Site</span>
            </button>
          </div>

          {/* Simulated Role Selector */}
          <div className="bg-[#EEF3EE] rounded-xl border border-[#BDD0BF]/50 p-3.5 space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1F4336]">
              Simulated Role Access
            </p>
            <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Switch dashboard role">
              <button
                type="button"
                aria-pressed={role === 'administrator'}
                onClick={() => onChangeRole('administrator')}
                className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  role === 'administrator'
                    ? 'bg-[#1F4336] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#1E352B] border border-[#BDD0BF]/50 hover:bg-[#D8E5D9]/45'
                }`}
              >
                Administrator
              </button>
              <button
                type="button"
                aria-pressed={role === 'psychologist'}
                onClick={() => onChangeRole('psychologist')}
                className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  role === 'psychologist'
                    ? 'bg-[#1F4336] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#1E352B] border border-[#BDD0BF]/50 hover:bg-[#D8E5D9]/45'
                }`}
              >
                Psychologist
              </button>
            </div>
            <p className="text-[11px] text-[#1E352B]/70 leading-relaxed">
              {permissions.roleSummary}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Dashboard sections" className="flex lg:flex-col gap-1.5 overflow-x-auto">
            {(
              [
                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                { id: 'requests', label: 'Appointment Requests', icon: Inbox },
                { id: 'calendar', label: 'Shared Calendar', icon: Calendar },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#D8E5D9]/70 text-[#1F4336]'
                      : 'text-[#1E352B]/75 hover:bg-[#EEF3EE] hover:text-[#1E352B]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block space-y-4 pt-4 border-t border-[#BDD0BF]/35">
          <p className="text-[11px] text-[#1E352B]/60 leading-relaxed">
            Prototype simulation only: role switching demonstrates permission boundaries and is not production authentication.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="w-full inline-flex items-center gap-2 px-3 py-2.5 rounded-lg border border-[#BDD0BF]/60 text-xs font-medium text-[#1E352B] hover:bg-[#EEF3EE] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Public Website</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-[#FFFFFF] border-b border-[#BDD0BF]/40 px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#1E352B]/60">
              MindCare · {permissions.roleTitle} Workspace
            </p>
            <h1 className="font-sans font-semibold text-xl sm:text-2xl tracking-tight text-[#1E352B]">
              {activeTab === 'overview'
                ? 'Practice Overview'
                : activeTab === 'requests'
                ? 'Appointment Requests'
                : 'Shared Calendar & Availability'}
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#1F4336] bg-[#D8E5D9]/50 border border-[#BDD0BF]/50 px-3 py-2 rounded-lg">
            {role === 'psychologist' ? (
              <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>Signed in (Simulated): {permissions.roleTitle}</span>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1280px] w-full mx-auto">
          {activeTab === 'overview' && (
            <DashboardOverview
              requests={requests}
              role={role}
              referenceTodayStr={referenceTodayStr}
              onInspectRequest={(req) => setInspectedRequestId(req.id)}
              onOpenRequestsTab={() => setActiveTab('requests')}
              onOpenCalendarTab={() => setActiveTab('calendar')}
            />
          )}

          {activeTab === 'requests' && (
            <RequestsTable
              requests={requests}
              onInspectRequest={(req) => setInspectedRequestId(req.id)}
            />
          )}

          {activeTab === 'calendar' && (
            <SharedCalendar
              requests={requests}
              availabilityOverrides={availabilityOverrides}
              role={role}
              referenceTodayStr={referenceTodayStr}
              onToggleSlotAvailability={onToggleSlotAvailability}
              onInspectRequest={(req) => setInspectedRequestId(req.id)}
            />
          )}
        </main>
      </div>

      <RequestDetailModal
        request={inspectedRequest}
        allRequests={requests}
        availabilityOverrides={availabilityOverrides}
        role={role}
        onClose={() => setInspectedRequestId(null)}
        onApplyTransition={onApplyTransition}
      />
    </div>
  );
};
