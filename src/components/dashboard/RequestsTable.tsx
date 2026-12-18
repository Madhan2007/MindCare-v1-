import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AppointmentRequest, AppointmentStatus } from '../../types/mindcare';
import { formatDisplayDate, formatTimeLabel } from '../../utils/bookingLogic';
import { StatusLabel } from '../ui/StatusLabel';
import { Button } from '../ui/Button';

interface RequestsTableProps {
  requests: AppointmentRequest[];
  onInspectRequest: (req: AppointmentRequest) => void;
}

const STATUS_FILTERS: ('All' | AppointmentStatus)[] = [
  'All',
  'New',
  'Under Review',
  'Information Required',
  'Alternative Proposed',
  'Confirmed',
  'Declined',
  'Cancelled',
  'Completed',
];

export const RequestsTable: React.FC<RequestsTableProps> = ({
  requests,
  onInspectRequest,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AppointmentStatus>('All');

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...requests]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .filter((req) => {
        const matchesStatus =
          statusFilter === 'All' || req.status === statusFilter;
        const matchesQuery =
          !q ||
          req.clientName.toLowerCase().includes(q) ||
          req.referenceCode.toLowerCase().includes(q) ||
          (req.contactEmail ?? '').toLowerCase().includes(q) ||
          (req.contactPhone ?? '').toLowerCase().includes(q);
        return matchesStatus && matchesQuery;
      });
  }, [requests, searchQuery, statusFilter]);

  return (
    <div className="bg-[#FFFFFF] rounded-xl border border-[#BDD0BF]/50">
      {/* Header & Controls */}
      <div className="p-5 sm:p-6 border-b border-[#BDD0BF]/40 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-sans font-semibold text-lg sm:text-xl text-[#1E352B]">
              Appointment Requests
            </h2>
            <p className="text-xs text-[#1E352B]/65 mt-0.5">
              Showing {filteredRequests.length} of {requests.length} requests
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-[#1E352B]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search client name or reference..."
              aria-label="Search appointment requests"
              className="w-full min-h-[42px] pl-10 pr-3 py-2 rounded-lg border border-[#BDD0BF] bg-[#EEF3EE] text-sm text-[#1E352B] placeholder:text-[#1E352B]/45 focus:bg-[#FFFFFF] focus:border-[#1F4336] focus:outline-none"
            />
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter by request status"
        >
          {STATUS_FILTERS.map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1F4336] text-[#FFFFFF]'
                    : 'bg-[#EEF3EE] text-[#1E352B]/80 hover:bg-[#D8E5D9]/70'
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Table */}
      {filteredRequests.length === 0 ? (
        <div className="p-12 text-center text-sm text-[#1E352B]/65">
          No appointment requests match your current search or status filter.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#BDD0BF]/40 bg-[#EEF3EE]/80 text-[11px] font-semibold uppercase tracking-wider text-[#1E352B]/65">
                <th className="py-3.5 px-5">Client</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Preferred Date</th>
                <th className="py-3.5 px-4">Time</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#BDD0BF]/30 text-sm">
              {filteredRequests.map((req) => (
                <tr
                  key={req.id}
                  className="hover:bg-[#EEF3EE]/70 transition-colors"
                >
                  <td className="py-4 px-5">
                    <div className="font-medium text-[#1E352B]">{req.clientName}</div>
                    <div className="font-mono text-[11px] text-[#1E352B]/55 tabular-nums">
                      {req.referenceCode}
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-[#1E352B]/85">
                    {req.consultationType === 'online' ? 'Online (Meet)' : 'In-Person'}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-[#1E352B] tabular-nums">
                    {formatDisplayDate(req.preferredDate)}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-[#1E352B] tabular-nums">
                    {formatTimeLabel(req.preferredTime)}
                  </td>
                  <td className="py-4 px-4 text-xs text-[#1E352B]/80">
                    <div>{req.contactEmail || req.contactPhone}</div>
                    <div className="capitalize text-[#1E352B]/55">
                      Via {req.preferredCommunication}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <StatusLabel status={req.status} />
                  </td>
                  <td className="py-4 px-5 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      aria-label={`Review request for ${req.clientName}`}
                      onClick={() => onInspectRequest(req)}
                    >
                      Review
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
