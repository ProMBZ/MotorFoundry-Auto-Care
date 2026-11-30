export interface AppointmentFormValues {
  fullName: string;
  email: string;
  phone: string;
  vehicle: string;
  service: string;
  message: string;
}

export type AppointmentFormErrors = Partial<Record<keyof AppointmentFormValues, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: AppointmentFormErrors;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function extractDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatUSPhone(value: string): string {
  const digits = extractDigits(value).slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function isValidPhone(value: string): boolean {
  const digits = extractDigits(value);
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export function validateAppointmentForm(values: AppointmentFormValues): ValidationResult {
  const errors: AppointmentFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (for example, name@domain.com).';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Please enter a valid 10-digit US phone number.';
  }

  if (!values.vehicle.trim() || values.vehicle.trim().length < 3) {
    errors.vehicle = 'Please include your vehicle year, make, and model.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select the service you are inquiring about.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief description of your concern or request (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
