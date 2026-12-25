import type { Task } from '../../../types/task';
import { useEffect, useRef } from 'react';
import { draggable } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (id: string) => void;
}

export const TaskCard = ({ task, onEdit, onDelete }: TaskCardProps) => {
  const isCompleted = task.status === 'completed';
  const isActive = task.status === 'active';
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element || isCompleted) return;

    return draggable({
      element,
      getInitialData: () => ({
        type: 'task',
        taskId: task.id,
      }),
    });
  }, [task.id, isCompleted]);

  return (
    <div
      className={`flex h-[20vh] flex-col justify-between gap-2 rounded-lg border bg-[#e6e6e6] p-3 ${
        isCompleted ? 'border-amber-300 opacity-60' : ''
      } ${isActive ? 'border-blue-700' : ''}`}
      ref={ref}
    >
      <div className="flex h-[75%] flex-col justify-start gap-2 rounded-2xl border bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-row items-center gap-3">
            <span className="flex w-6 shrink-0 justify-center rounded-full border border-gray-400">
              {task.priority}
            </span>
            <h3 className="truncate text-sm font-medium">{task.title}</h3>
          </div>
        </div>
        <p className="m-1 line-clamp-3 p-2 text-xs">{task.description}</p>
      </div>

      <div className="flex flex-row justify-between gap-3 text-xs">
        <div className="flex flex-row flex-wrap justify-between gap-3">
          {task.startDate && (
            <span className="text-green-600">
              {task.startDate.toLocaleDateString()}
            </span>
          )}
          <span className="text-red-600">
            {task.dueDate.toLocaleDateString()}
          </span>
        </div>
        <div className="flex flex-row gap-3">
          {onDelete && (
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => onDelete(task.id)}
              aria-label={`Delete ${task.title}`}
            >
              🗑️
            </button>
          )}
          {onEdit && (
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => onEdit(task)}
              aria-label={`Edit ${task.title}`}
            >
              ✏️
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
