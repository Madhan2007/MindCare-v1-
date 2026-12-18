import React from 'react';
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  Clock,
  Eye,
  MinusCircle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { AppointmentStatus } from '../../types/mindcare';

interface StatusLabelProps {
  status: AppointmentStatus;
}

const statusConfig: Record<
  AppointmentStatus,
  { colorClass: string; icon: React.ReactNode }
> = {
  New: {
    colorClass: 'text-[#1F4336] bg-[#D8E5D9]/70 border-[#BDD0BF]',
    icon: <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
  },
  'Under Review': {
    colorClass: 'text-[#1E352B] bg-[#EEF3EE] border-[#BDD0BF]',
    icon: <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
  },
  'Information Required': {
    colorClass: 'text-[#7C4A15] bg-[#FDF6EC] border-[#E6C79C]',
    icon: <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
  },
  'Alternative Proposed': {
    colorClass: 'text-[#1E4A5F] bg-[#EDF5F8] border-[#B6D4E0]',
    icon: <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
  },
  Confirmed: {
    colorClass: 'text-[#FFFFFF] bg-[#1F4336] border-[#1F4336]',
    icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
  },
  Declined: {
    colorClass: 'text-[#7A2E2E] bg-[#FDF2F2] border-[#E6BABA]',
    icon: <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
  },
  Cancelled: {
    colorClass: 'text-[#526058] bg-[#EEF3EE] border-[#BDD0BF]/60',
    icon: <MinusCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
  },
  Completed: {
    colorClass: 'text-[#1E352B] bg-[#D8E5D9]/45 border-[#6F8F7D]/60',
    icon: <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
  },
};

export const StatusLabel: React.FC<StatusLabelProps> = ({ status }) => {
  const cfg = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium whitespace-nowrap shrink-0 ${cfg.colorClass}`}
    >
      {cfg.icon}
      <span>{status}</span>
    </span>
  );
};
