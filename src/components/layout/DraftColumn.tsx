import { useState } from 'react';
import { useTaskStore } from '../../store/taskStore';
import { Column } from '../ui/Column';
import TaskModal from '../ui/TaskModal';
import TaskForm from '../ui/TaskForm';
import { TaskCard } from '../ui/TaskCard';
import type { Task } from '../../../types/task';
import plusIcon from '../../assets/icons/icons8-plus-30.png';

export const DraftColumn = () => {
  const { tasks, deleteTask } = useTaskStore();
  const [selectedTask, setSelectedTask] = useState<Task | undefined>();
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  return (
    <>
      <div className="flex items-start overflow-x-hidden overflow-y-auto">
        <Column title="Draft Tasks" columnId="draft">
          {tasks
            .filter((task) => task.status === 'draft')
            .map((task) => (
              <TaskCard
                onDelete={deleteTask}
                key={task.id}
                task={task}
                onEdit={(selected) => {
                  setSelectedTask(selected);
                  setShowEditModal(true);
                }}
              />
            ))}
        </Column>
        <button
          type="button"
          className="mt-5 cursor-pointer"
          onClick={() => setShowModal(true)}
          aria-label="Add a task"
        >
          <img src={plusIcon} alt="" className="h-8 w-8" />
        </button>
      </div>

      {showModal && (
        <TaskModal>
          <TaskForm mode="create" onClose={() => setShowModal(false)} />
        </TaskModal>
      )}

      {showEditModal && selectedTask && (
        <TaskModal>
          <TaskForm
            mode="edit"
            task={selectedTask}
            onClose={() => {
              setShowEditModal(false);
              setSelectedTask(undefined);
            }}
          />
        </TaskModal>
      )}
    </>
  );
};
