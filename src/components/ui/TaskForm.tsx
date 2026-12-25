import { useState } from 'react';
import { useTaskStore } from '../../store/taskStore';
import type { Task } from '../../../types/task';

interface Props {
  onClose: () => void;
  mode: 'create' | 'edit';
  task?: Task;
}

const toDateInputValue = (date?: Date | null) => {
  if (!date || Number.isNaN(date.getTime())) return '';

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const fromDateInputValue = (value: string) =>
  value ? new Date(`${value}T00:00:00`) : undefined;

const TaskForm = ({ mode, onClose, task }: Props) => {
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [priority, setPriority] = useState<1 | 2 | 3>(task?.priority ?? 1);
  const [startDate, setStartDate] = useState<Date | undefined>(
    task?.startDate ?? undefined
  );
  const [dueDate, setDueDate] = useState<Date | undefined>(
    task?.dueDate ?? undefined
  );
  const [error, setError] = useState('');
  const { addTask, updateTask } = useTaskStore();

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) {
      setError('Please enter a title and description.');
      return;
    }

    if (!dueDate || Number.isNaN(dueDate.getTime())) {
      setError('Please choose a valid due date.');
      return;
    }

    if (startDate && startDate > dueDate) {
      setError('The start date cannot be after the due date.');
      return;
    }

    if (mode === 'create') {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        startDate,
        dueDate,
        priority,
        status: 'draft',
      };

      addTask(newTask);
    } else if (task) {
      const updatedTask: Task = {
        ...task,
        title: title.trim(),
        description: description.trim(),
        dueDate,
        startDate,
        priority,
      };

      updateTask(updatedTask);
    }

    onClose();
  };

  return (
    <form
      className="flex flex-col gap-3 rounded-lg border bg-white p-3"
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      <label className="flex flex-col gap-1 text-sm">
        Task title
        <input
          className="rounded-md border p-2"
          placeholder="Task title..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Description
        <textarea
          className="rounded-md border p-2"
          placeholder="Task description..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={3}
          required
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Priority
        <select
          className="rounded-md border p-2"
          value={priority}
          onChange={(event) =>
            setPriority(Number(event.target.value) as 1 | 2 | 3)
          }
        >
          <option value={1}>Priority 1</option>
          <option value={2}>Priority 2</option>
          <option value={3}>Priority 3</option>
        </select>
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
          Start date
          <input
            type="date"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3 py-2"
            value={toDateInputValue(startDate)}
            max={toDateInputValue(dueDate)}
            onChange={(event) =>
              setStartDate(fromDateInputValue(event.target.value))
            }
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-gray-700">
          Due date <span className="text-red-500">*</span>
          <input
            type="date"
            className="w-full rounded-xl border border-gray-300 bg-gray-50 px-3 py-2"
            value={toDateInputValue(dueDate)}
            min={toDateInputValue(startDate)}
            onChange={(event) =>
              setDueDate(fromDateInputValue(event.target.value))
            }
            required
          />
        </label>
      </div>

      {error && <p className="text-sm text-red-600" role="alert">{error}</p>}

      <div className="flex justify-evenly gap-3">
        <button
          type="button"
          className="rounded-md bg-gray-200 px-4 py-2"
          onClick={onClose}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-md bg-black px-4 py-2 text-white"
        >
          {mode === 'create' ? 'Add Task' : 'Update Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
