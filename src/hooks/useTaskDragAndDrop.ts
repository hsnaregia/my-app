import { useEffect } from 'react';
import { monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { useTaskStore } from '../store/taskStore';
import type { Task } from '../../types/task';

const taskStatuses: Task['status'][] = ['draft', 'active', 'completed'];

export const useTaskDragAndDrop = () => {
  const moveTask = useTaskStore((state) => state.moveTask);

  useEffect(() => {
    return monitorForElements({
      onDrop({ source, location }) {
        const sourceData = source.data;
        const destination = location.current.dropTargets[0];

        if (sourceData.type !== 'task' || typeof sourceData.taskId !== 'string') {
          return;
        }

        const nextStatus = destination?.data.columnId;

        if (
          typeof nextStatus !== 'string' ||
          !taskStatuses.includes(nextStatus as Task['status'])
        ) {
          return;
        }

        const taskId = sourceData.taskId;
        const currentTask = useTaskStore
          .getState()
          .tasks.find((task) => task.id === taskId);

        if (!currentTask || currentTask.status === 'completed') return;

        if (currentTask.status === 'active' && nextStatus === 'draft') return;

        moveTask(taskId, nextStatus as Task['status']);
      },
    });
  }, [moveTask]);
};
