import { useState } from "react";

const CATEGORIES = ["Exam", "Event", "General"];
const PRIORITIES = ["Normal", "Urgent"];

function toDateInputValue(date) {
  if (!date) return "";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

export default function NoticeForm({ initialNotice, onSubmit, submitLabel }) {
  const [title, setTitle] = useState(initialNotice?.title ?? "");
  const [body, setBody] = useState(initialNotice?.body ?? "");
  const [category, setCategory] = useState(initialNotice?.category ?? "General");
  const [priority, setPriority] = useState(initialNotice?.priority ?? "Normal");
  const [publishDate, setPublishDate] = useState(toDateInputValue(initialNotice?.publishDate) || toDateInputValue(new Date()));
  const [imageUrl, setImageUrl] = useState(initialNotice?.imageUrl ?? "");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImageUrl(reader.result);
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setErrors({});
    setFormError("");

    const result = await onSubmit({ title, body, category, priority, publishDate, imageUrl });

    if (result?.errors) {
      setErrors(result.errors);
      setFormError("Please fix the highlighted fields.");
    } else if (result?.error) {
      setFormError(result.error);
    }

    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {formError && (
        <p className="rounded-md bg-red-50 px-4 py-2 text-sm text-red-700">{formError}</p>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-700">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
          placeholder="e.g. Mid-term exam schedule released"
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Body</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
          placeholder="Full notice details..."
        />
        {errors.body && <p className="mt-1 text-sm text-red-600">{errors.body}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {errors.priority && <p className="mt-1 text-sm text-red-600">{errors.priority}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Publish date</label>
        <input
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none sm:w-64"
        />
        {errors.publishDate && <p className="mt-1 text-sm text-red-600">{errors.publishDate}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700">Image (optional)</label>
        <input type="file" accept="image/*" onChange={handleImageChange} className="mt-1 block text-sm" />
        {imageUrl && (
          <div className="mt-3 flex items-center gap-3">
            <img src={imageUrl} alt="Preview" className="h-20 w-20 rounded-md object-cover" />
            <button
              type="button"
              onClick={() => setImageUrl("")}
              className="text-sm text-red-600 hover:underline"
            >
              Remove image
            </button>
          </div>
        )}
        {errors.imageUrl && <p className="mt-1 text-sm text-red-600">{errors.imageUrl}</p>}
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50"
        >
          {submitting ? "Saving..." : submitLabel}
        </button>
        <a href="/" className="text-sm text-slate-600 hover:underline">Cancel</a>
      </div>
    </form>
  );
}
