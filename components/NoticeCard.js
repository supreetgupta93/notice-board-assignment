function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const CATEGORY_STYLES = {
  Exam: "bg-purple-100 text-purple-700",
  Event: "bg-blue-100 text-blue-700",
  General: "bg-slate-100 text-slate-700",
};

export default function NoticeCard({ notice, onDelete }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      {notice.imageUrl && (
        <img src={notice.imageUrl} alt="" className="h-40 w-full object-cover" />
      )}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900 break-words">{notice.title}</h3>
          {notice.priority === "Urgent" && (
            <span className="shrink-0 rounded-full bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
              Urgent
            </span>
          )}
        </div>

        <p className="line-clamp-4 flex-1 whitespace-pre-wrap text-sm text-slate-600">{notice.body}</p>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`rounded-full px-2 py-0.5 font-medium ${CATEGORY_STYLES[notice.category]}`}>
            {notice.category}
          </span>
          <span className="text-slate-400">{formatDate(notice.publishDate)}</span>
        </div>

        <div className="mt-2 flex gap-3 border-t border-slate-100 pt-3">
          <a
            href={`/notices/${notice.id}/edit`}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Edit
          </a>
          <button
            onClick={() => onDelete(notice)}
            className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
