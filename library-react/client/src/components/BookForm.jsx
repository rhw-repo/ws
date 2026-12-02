import { useAddBook } from "../hooks/useAddBook.js";
import { useValidatedForm } from "../hooks/useValidatedForm.js";
import FieldHint from "./FieldHint.jsx";
import { RULES } from "../utils/validation.js";

const FIELD_RULES = { title: RULES.title, author: RULES.author };

const inputClasses =
  "w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function BookForm() {
  const { values, errors, handleChange, handleBlur, validateAll, reset } = useValidatedForm(
    FIELD_RULES,
    { title: "", author: "", status: "to-read" },
  );
  const addBookMutation = useAddBook();

  function handleSubmit(e) {
    e.preventDefault();
    if (!validateAll()) return;

    addBookMutation.mutate(
      { title: values.title.trim(), author: values.author.trim(), status: values.status },
      { onSuccess: reset }
    );
  }

  return (
    <div className="rounded-lg bg-white p-6 shadow-lg mt-4">
      <h2 className="mb-4 text-lg font-semibold text-taupe-950">Add a book</h2>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-3 sm:flex-row sm:items-start"
      >
        <div className="flex-1">
          <label htmlFor="title" className="mb-1 block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={200}
            aria-invalid={Boolean(errors.title)}
            aria-describedby="title-hint"
            className={inputClasses}
          />
          <FieldHint id="title-hint" help={FIELD_RULES.title.help} error={errors.title} />
        </div>
        <div className="flex-1">
          <label htmlFor="author" className="mb-1 block text-sm font-medium text-gray-700">
            Author
          </label>
          <input
            id="author"
            type="text"
            name="author"
            value={values.author}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={200}
            aria-invalid={Boolean(errors.author)}
            aria-describedby="author-hint"
            className={inputClasses}
          />
          <FieldHint id="author-hint" help={FIELD_RULES.author.help} error={errors.author} />
        </div>
        <div>
          <label htmlFor="status" className="mb-1 block text-sm font-medium text-gray-700 px-2">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={values.status}
            onChange={handleChange}
            className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="to-read">To Read</option>
            <option value="reading">Reading</option>
            <option value="finished">Finished</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={addBookMutation.isPending}
          className="rounded-md bg-taupe-700 px-4 py-2 font-medium text-neutral-50 hover:bg-taupe-900 disabled:opacity-50 sm:mt-6"
        >
          {addBookMutation.isPending ? "Adding..." : "Add"}
        </button>
      </form>
      {addBookMutation.isError && (
        <p className="mt-2 text-sm text-red-600">{addBookMutation.error.message}</p>
      )}
    </div>
  );
}
