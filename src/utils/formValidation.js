const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm({ name, email, subject, message }) {
  const errors = {};

  const trimmedName = name?.trim() ?? "";
  if (!trimmedName) {
    errors.name = "Name is required.";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const trimmedEmail = email?.trim() ?? "";
  if (!trimmedEmail) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Enter a valid email address.";
  }

  const trimmedSubject = subject?.trim() ?? "";
  if (!trimmedSubject) {
    errors.subject = "Subject is required.";
  } else if (trimmedSubject.length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  }

  const trimmedMessage = message?.trim() ?? "";
  if (!trimmedMessage) {
    errors.message = "Message is required.";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
