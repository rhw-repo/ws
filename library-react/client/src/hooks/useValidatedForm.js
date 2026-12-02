import { useState } from "react";

// Form state plus validation. Errors appear when a field is left (blur) or
// on submit, not on every keystroke. Once a field shows an error, it is
// re-checked as the user types, so the message clears as soon as it's fixed.
// Inputs must have a `name` matching a key in `initialValues`.
export function useValidatedForm(rules, initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function check(name, value) {
    const message = rules[name]?.validate(value) ?? "";
    setErrors((prev) => ({ ...prev, [name]: message }));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) check(name, value);
  }

  function handleBlur(e) {
    check(e.target.name, e.target.value);
  }

  // Checks every field that has a rule. Returns true when all are valid.
  function validateAll() {
    const next = {};
    for (const [name, rule] of Object.entries(rules)) {
      next[name] = rule.validate(values[name]);
    }
    setErrors(next);
    return Object.values(next).every((message) => !message);
  }

  function reset() {
    setValues(initialValues);
    setErrors({});
  }

  return { values, errors, handleChange, handleBlur, validateAll, reset };
}
