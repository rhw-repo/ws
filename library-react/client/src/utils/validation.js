import DOMPurify from "dompurify";

// Frontend input rules. The server repeats these checks in
// server/routes/auth.js and server/routes/books.js, so keep the two in step.

const NO_MARKUP = { ALLOWED_TAGS: [], ALLOWED_ATTR: [] };

// Security policy: user input is sanitized on the frontend. Instead of
// silently changing what was typed, input is rejected if DOMPurify would
// change it. ALLOWED_TAGS: [] stops "safe" tags such as <b> from passing,
// and the regex also catches a lone ">", which DOMPurify leaves alone.
export function isClean(value) {
  return DOMPurify.sanitize(value, NO_MARKUP) === value && !/[<>]/.test(value);
}

function checkText(value, { label, plural, required, max }) {
  if (!value.trim()) return required ? `${label} is required.` : "";
  if (value.length > max) return `${label} can be up to ${max} characters.`;
  if (!isClean(value)) return `${plural} can't include < or >.`;
  return "";
}

const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Each rule has optional help text (shown under the field) and a validate
// function that returns an error message, or "" when the value is fine.
export const RULES = {
  email: {
    help: "e.g. name@example.com",
    validate(value) {
      if (!value.trim()) return "Email is required.";
      if (!EMAIL_FORMAT.test(value.trim()) || !isClean(value)) {
        return "Enter a valid email address, like name@example.com.";
      }
      return "";
    },
  },

  // Passwords are deliberately NOT sanitized, following OWASP guidance:
  // they are only ever hashed, never displayed, and sanitizing would
  // silently change the password the user chose.
  newPassword: {
    help: "8–15 characters. Any letters, numbers or symbols.",
    validate: (value) =>
      value.length >= 8 && value.length <= 15
        ? ""
        : "Password must be 8–15 characters.",
  },
  password: {
    validate: (value) => (value ? "" : "Password is required."),
  },

  name: {
    help: "Optional. Up to 100 characters. Can't include < or >.",
    validate: (value) =>
      checkText(value, { label: "Name", plural: "Names", required: false, max: 100 }),
  },
  title: {
    help: "Up to 200 characters. Can't include < or >.",
    validate: (value) =>
      checkText(value, { label: "Title", plural: "Titles", required: true, max: 200 }),
  },
  author: {
    help: "Up to 200 characters. Can't include < or >.",
    validate: (value) =>
      checkText(value, { label: "Author", plural: "Authors", required: true, max: 200 }),
  },
};
