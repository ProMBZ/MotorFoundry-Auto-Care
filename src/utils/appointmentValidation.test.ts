import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatUSPhone,
  isValidPhone,
  validateAppointmentForm,
  type AppointmentFormValues,
} from './appointmentValidation';
import { filterServicesByCategory, SERVICES } from '../data/services';

const validPayload: AppointmentFormValues = {
  fullName: 'Jordan Mercer',
  email: 'jordan.mercer@example.com',
  phone: '(614) 555-0142',
  vehicle: '2019 Honda Accord EX',
  service: 'Brake Repair',
  message: 'Hearing a light squeal from the front passenger wheel during low-speed stops.',
};

test('validateAppointmentForm accepts complete valid submission', () => {
  const result = validateAppointmentForm(validPayload);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('validateAppointmentForm rejects empty submission with all required field errors', () => {
  const result = validateAppointmentForm({
    fullName: '',
    email: '',
    phone: '',
    vehicle: '',
    service: '',
    message: '',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.vehicle);
  assert.ok(result.errors.service);
  assert.ok(result.errors.message);
});

test('validateAppointmentForm rejects malformed email and short phone number', () => {
  const result = validateAppointmentForm({
    ...validPayload,
    email: 'not-an-email',
    phone: '614-55',
    message: 'Too short',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.message);
  assert.equal(result.errors.fullName, undefined);
});

test('isValidPhone supports 10-digit and 11-digit US numbers', () => {
  assert.equal(isValidPhone('(614) 555-0194'), true);
  assert.equal(isValidPhone('1-614-555-0194'), true);
  assert.equal(isValidPhone('614555019'), false);
});

test('formatUSPhone progressively formats digits cleanly', () => {
  assert.equal(formatUSPhone('6145550194'), '(614) 555-0194');
  assert.equal(formatUSPhone('614555'), '(614) 555');
  assert.equal(formatUSPhone('614'), '(614');
});

test('SERVICES contains all 11 requested services including tuning and category filter works', () => {
  assert.equal(SERVICES.length, 11);
  assert.equal(filterServicesByCategory(SERVICES, 'all').length, 11);
  const undercarriage = filterServicesByCategory(SERVICES, 'undercarriage');
  assert.equal(undercarriage.length, 3);
  assert.ok(undercarriage.some((s) => s.name === 'Brake Repair'));
  assert.ok(undercarriage.some((s) => s.name === 'Tire Services'));
  assert.ok(undercarriage.some((s) => s.name === 'Suspension & Steering'));
  const powertrain = filterServicesByCategory(SERVICES, 'powertrain');
  assert.ok(powertrain.some((s) => s.name === 'Engine Tuning & Calibration'));
});
