// Shows a field's error if it has one, otherwise its help text.
// Link it to the input with aria-describedby={id}.
export default function FieldHint({ id, help, error }) {
  if (error) {
    return (
      <p id={id} className="mt-1 text-sm text-red-600">
        {error}
      </p>
    );
  }
  if (help) {
    return (
      <p id={id} className="mt-1 text-xs text-gray-500">
        {help}
      </p>
    );
  }
  return null;
}
