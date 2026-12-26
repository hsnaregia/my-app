const TASK_STATUSES = new Set(["draft", "active", "completed"]);
const TASK_PRIORITIES = new Set([1, 2, 3]);

function toValidDate(value) {
  if (value === null || value === undefined || value === "") return undefined;
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function toDateInputValue(value) {
  const date = value instanceof Date ? value : value ? new Date(value) : undefined;
  if (!date || Number.isNaN(date.getTime())) return "";

  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function fromDateInputValue(value) {
  if (typeof value !== "string" || !value) return undefined;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(0);
  date.setHours(0, 0, 0, 0);
  date.setFullYear(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return undefined;
  }

  return date;
}

export function validateTaskInput({ title, description, startDate, dueDate }) {
  if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    !title.trim() ||
    !description.trim()
  ) {
    return "Please enter a title and description.";
  }

  const due = toValidDate(dueDate);
  if (!due) return "Please choose a valid due date.";

  if (startDate !== undefined && startDate !== null && startDate !== "") {
    const start = toValidDate(startDate);
    if (!start) return "Please choose a valid start date.";
    if (start > due) return "The start date cannot be after the due date.";
  }

  return null;
}

export function restorePersistedTasks(value) {
  if (!Array.isArray(value)) return [];

  return value.flatMap((task) => {
    if (!task || typeof task !== "object" || Array.isArray(task)) return [];
    if (typeof task.id !== "string" || !task.id.trim()) return [];
    if (typeof task.title !== "string" || !task.title.trim()) return [];
    if (typeof task.description !== "string" || !task.description.trim()) return [];

    const dueDate = toValidDate(task.dueDate);
    if (!dueDate) return [];

    const candidateStartDate = task.startDate ? toValidDate(task.startDate) : undefined;
    const startDate = candidateStartDate && candidateStartDate <= dueDate
      ? candidateStartDate
      : undefined;

    return [{
      ...task,
      title: task.title.trim(),
      description: task.description.trim(),
      dueDate,
      startDate,
      priority: TASK_PRIORITIES.has(task.priority) ? task.priority : 1,
      status: TASK_STATUSES.has(task.status) ? task.status : "draft",
    }];
  });
}
