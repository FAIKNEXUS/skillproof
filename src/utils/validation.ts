export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validateLoginForm(email: string, password: string): ValidationResult {
  const errors: Record<string, string> = {};

  if (!email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Enter your password.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateRegisterForm(values: {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Create a password.';
  } else if (values.password.length < 8) {
    errors.password = 'Use at least 8 characters.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Confirm your password.';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateForgotPasswordForm(email: string): ValidationResult {
  const errors: Record<string, string> = {};
  if (!email.trim()) {
    errors.email = 'Enter the email associated with your account.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateResetPasswordForm(password: string, confirmPassword: string): ValidationResult {
  const errors: Record<string, string> = {};
  if (!password || password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateUrlOptional(url: string): boolean {
  if (!url.trim()) return true;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function computeProfileCompletion(profile: {
  fullName: string;
  college: string;
  department: string;
  academicYear: string;
  programmingLanguages: string[];
  skills: string[];
  projects: Array<{ title: string }>;
  githubUrl: string;
  linkedinUrl: string;
  bio: string;
}): number {
  const checks = [
    Boolean(profile.fullName.trim()),
    Boolean(profile.college.trim()),
    Boolean(profile.department.trim()),
    Boolean(profile.academicYear.trim()),
    profile.programmingLanguages.length > 0,
    profile.skills.length >= 2,
    profile.projects.length > 0,
    Boolean(profile.githubUrl.trim()),
    Boolean(profile.linkedinUrl.trim()),
    Boolean(profile.bio.trim().length >= 20),
  ];
  const done = checks.filter(Boolean).length;
  return Math.round((done / checks.length) * 100);
}
