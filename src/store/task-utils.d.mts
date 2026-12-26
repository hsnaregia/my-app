import type { Task } from "../../types/task";

export function toDateInputValue(value?: Date | string | null): string;
export function fromDateInputValue(value: string): Date | undefined;
export function validateTaskInput(values: {
  title: string;
  description: string;
  startDate?: Date;
  dueDate?: Date;
}): string | null;
export function restorePersistedTasks(value: unknown): Task[];
