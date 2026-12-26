import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Task } from "../../types/task";
import { restorePersistedTasks } from "./task-utils.mjs";

interface States {
  tasks: Task[];
}

interface Actions {
  addTask: (task: Task) => void;
  updateTask: (updatedTask: Task) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, status: Task["status"]) => void;
}

type TaskStore = States & Actions;

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [],

      addTask: (task) =>
        set((state) => ({
          tasks: [...state.tasks, task],
        })),

      updateTask: (updatedTask) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task
          ),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      moveTask: (taskId, status) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, status } : task
          ),
        })),
    }),
    {
      name: "task-storage",
      merge: (persistedState, currentState) => {
        const persisted = persistedState as
          | { tasks?: unknown }
          | undefined;

        const tasks = Array.isArray(persisted?.tasks)
          ? restorePersistedTasks(persisted.tasks)
          : currentState.tasks;

        return {
          ...currentState,
          ...persisted,
          tasks,
        };
      },
    }
  )
);
