import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyStatusTransition,
  generateMonthCalendar,
  getDaySlotsWithStatus,
  getRolePermissions,
  hasConfirmedConflict,
  isValidEmailOrPhone,
  validateContactStep,
} from './bookingLogic';
import { AppointmentRequest, BookingDraft } from '../types/mindcare';

const sampleRequests: AppointmentRequest[] = [
  {
    id: 'req-1',
    referenceCode: 'MC-2026-101',
    clientName: 'Sample Client A',
    contactEmail: 'client.a@example.test',
    preferredCommunication: 'email',
    consultationType: 'online',
    preferredDate: '2026-12-18',
    preferredTime: '09:00',
    status: 'Confirmed',
    createdAt: '2026-12-15T08:00:00Z',
    updatedAt: '2026-12-15T09:00:00Z',
    history: [],
  },
  {
    id: 'req-2',
    referenceCode: 'MC-2026-102',
    clientName: 'Sample Client B',
    contactPhone: '+63 900 000 0001',
    preferredCommunication: 'whatsapp',
    consultationType: 'in_person',
    preferredDate: '2026-12-18',
    preferredTime: '09:00',
    status: 'New',
    createdAt: '2026-12-16T10:00:00Z',
    updatedAt: '2026-12-16T10:00:00Z',
    history: [],
  },
];

test('calendar generation marks Sundays and past dates as non-bookable', () => {
  const cells = generateMonthCalendar(2026, 11, '2026-12-17'); // Dec 2026
  const dec16 = cells.find((c) => c.dateStr === '2026-12-16');
  const dec18 = cells.find((c) => c.dateStr === '2026-12-18'); // Friday
  const dec20 = cells.find((c) => c.dateStr === '2026-12-20'); // Sunday

  assert.equal(dec16?.isBookableDay, false);
  assert.equal(dec18?.isBookableDay, true);
  assert.equal(dec20?.isBookableDay, false);
});

test('contact validation enforces required fields and accepts email or PH phone', () => {
  assert.equal(isValidEmailOrPhone('maria@example.com'), true);
  assert.equal(isValidEmailOrPhone('+63 917 000 1234'), true);
  assert.equal(isValidEmailOrPhone('abc'), false);

  const emptyDraft: BookingDraft = {
    consultationType: null,
    preferredDate: '',
    preferredTime: '',
    fullName: '',
    contactInfo: '',
    preferredCommunication: 'email',
    optionalMessage: '',
  };
  const errors = validateContactStep(emptyDraft);
  assert.ok(errors.consultationType);
  assert.ok(errors.schedule);
  assert.ok(errors.fullName);
  assert.ok(errors.contactInfo);

  const validDraft: BookingDraft = {
    consultationType: 'online',
    preferredDate: '2026-12-19',
    preferredTime: '10:30',
    fullName: 'Marco Santos',
    contactInfo: 'marco@example.test',
    preferredCommunication: 'email',
    optionalMessage: '',
  };
  assert.deepEqual(validateContactStep(validDraft), {});
});

test('prevents confirming an overlapping appointment on the same date and time', () => {
  const conflict = hasConfirmedConflict(sampleRequests, '2026-12-18', '09:00', 'req-2');
  assert.equal(conflict?.id, 'req-1');

  const result = applyStatusTransition(
    sampleRequests,
    'req-2',
    'Confirmed',
    'psychologist',
    '2026-12-17T09:00:00Z'
  );
  assert.equal(result.ok, false);
  assert.match(result.error ?? '', /Conflict detected/);
});

test('allows proposing an alternative open slot and prevents proposing a confirmed slot', () => {
  const blockedProposal = applyStatusTransition(
    sampleRequests,
    'req-2',
    'Alternative Proposed',
    'administrator',
    '2026-12-17T09:05:00Z',
    { proposedDate: '2026-12-18', proposedTime: '09:00' }
  );
  assert.equal(blockedProposal.ok, false);

  const validProposal = applyStatusTransition(
    sampleRequests,
    'req-2',
    'Alternative Proposed',
    'administrator',
    '2026-12-17T09:06:00Z',
    {
      proposedDate: '2026-12-18',
      proposedTime: '10:30',
      operationalNote: 'Suggested 10:30 AM open slot.',
    }
  );
  assert.equal(validProposal.ok, true);
  const updated = validProposal.updatedRequests?.find((r) => r.id === 'req-2');
  assert.equal(updated?.status, 'Alternative Proposed');
  assert.equal(updated?.proposedTime, '10:30');
  assert.equal(updated?.history.length, 1);
});

test('role permissions restrict clinical preparation notes from administrator', () => {
  const adminPerms = getRolePermissions('administrator');
  const psychPerms = getRolePermissions('psychologist');

  assert.equal(adminPerms.canViewClinicalNotes, false);
  assert.equal(adminPerms.canManageAvailability, false);
  assert.equal(psychPerms.canViewClinicalNotes, true);
  assert.equal(psychPerms.canManageAvailability, true);
});

test('day slot status shows confirmed, pending, and blocked availability accurately', () => {
  const slots = getDaySlotsWithStatus('2026-12-18', sampleRequests, {
    '2026-12-18': { date: '2026-12-18', blockedSlots: ['15:00'] },
  });
  const s0900 = slots.find((s) => s.time === '09:00');
  const s1030 = slots.find((s) => s.time === '10:30');
  const s1500 = slots.find((s) => s.time === '15:00');

  assert.equal(s0900?.status, 'confirmed');
  assert.equal(s1030?.status, 'available');
  assert.equal(s1500?.status, 'blocked');
});
