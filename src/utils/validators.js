/* ── Username ── */
export function validateUsername(val) {
  if (!val) return 'Username is required.';
  if (val.length < 4) return 'Must be at least 4 characters.';
  if (val.length > 20) return 'Must be 20 characters or fewer.';
  if (!/[A-Z]/.test(val)) return 'Must contain at least one uppercase letter.';
  if (/\s/.test(val)) return 'No spaces allowed.';
  if (!/^[A-Za-z0-9_]+$/.test(val)) return 'Only letters, numbers and underscores.';
  return '';
}

/* ── Password strength ── */
export const PASSWORD_RULES = [
  { id: 'length',    label: 'At least 8 chars',      test: v => v.length >= 8 },
  { id: 'upper',     label: 'Uppercase letter',       test: v => /[A-Z]/.test(v) },
  { id: 'lower',     label: 'Lowercase letter',       test: v => /[a-z]/.test(v) },
  { id: 'number',    label: 'Number',                 test: v => /\d/.test(v) },
  { id: 'special',   label: 'Special character',      test: v => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(v) },
  { id: 'noSpace',   label: 'No spaces',              test: v => !/\s/.test(v) },
];

export function getPasswordScore(password) {
  return PASSWORD_RULES.filter(r => r.test(password)).length;
}

export function getStrengthLabel(score) {
  if (score <= 1) return { label: 'Very Weak', color: '#e74c3c', width: '10%' };
  if (score === 2) return { label: 'Weak',      color: '#e67e22', width: '28%' };
  if (score === 3) return { label: 'Fair',      color: '#f1c40f', width: '48%' };
  if (score === 4) return { label: 'Good',      color: '#2ecc71', width: '70%' };
  if (score === 5) return { label: 'Strong',    color: '#27ae60', width: '88%' };
  return              { label: 'Very Strong', color: '#1e8449', width: '100%' };
}

/* ── Field validators ── */
export function validateEmail(v) {
  if (!v) return 'Email is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email.';
  return '';
}

export function validateRequired(v, name = 'Field') {
  return v ? '' : `${name} is required.`;
}

export function validatePhone(v) {
  if (!v) return '';
  if (!/^\+?[\d\s\-().]{7,20}$/.test(v)) return 'Enter a valid phone number.';
  return '';
}
