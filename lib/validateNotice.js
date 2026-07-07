const CATEGORIES = ["Exam", "Event", "General"];
const PRIORITIES = ["Normal", "Urgent"];

export function validateNotice(body) {
  const errors = {};
  const { title, body: content, category, priority, publishDate, imageUrl } = body ?? {};

  if (typeof title !== "string" || title.trim().length === 0) {
    errors.title = "Title is required.";
  } else if (title.length > 200) {
    errors.title = "Title must be 200 characters or fewer.";
  }

  if (typeof content !== "string" || content.trim().length === 0) {
    errors.body = "Body is required.";
  }

  if (!CATEGORIES.includes(category)) {
    errors.category = `Category must be one of ${CATEGORIES.join(", ")}.`;
  }

  if (!PRIORITIES.includes(priority)) {
    errors.priority = `Priority must be one of ${PRIORITIES.join(", ")}.`;
  }

  if (typeof publishDate !== "string" || publishDate.trim() === "" || Number.isNaN(Date.parse(publishDate))) {
    errors.publishDate = "A valid publish date is required.";
  }

  if (imageUrl !== undefined && imageUrl !== null && typeof imageUrl !== "string") {
    errors.imageUrl = "Image must be a string URL or data URI.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      title: typeof title === "string" ? title.trim() : title,
      body: typeof content === "string" ? content.trim() : content,
      category,
      priority,
      publishDate: new Date(publishDate),
      imageUrl: imageUrl || null,
    },
  };
}
