/**
 * Client-side validation helpers.
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  if (!email?.trim()) return 'Email is required';
  if (!EMAIL_REGEX.test(email.trim())) return 'Please enter a valid email';
  return null;
}

export function validatePassword(password, minLength = 6) {
  if (!password) return 'Password is required';
  if (password.length < minLength) return `Password must be at least ${minLength} characters`;
  return null;
}

export function validateName(name) {
  if (!name?.trim()) return 'Name is required';
  return null;
}

export function validateTaskTitle(title) {
  if (!title?.trim()) return 'Title is required';
  return null;
}
