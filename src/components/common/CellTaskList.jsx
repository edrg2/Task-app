import { useSelector, useDispatch } from "react-redux";
import {
  toggleTaskCompletion,
  deleteTask,
  selectTask,
} from "../../store/slices/tasksSlice";

import TaskItem from "../ui/TaskItem";

export default function CellTaskList() {
  const tasks = useSelector((state) => state.tasks.items);
  const dispatch = useDispatch();

  const handleToggleComplete = (id) => {
    dispatch(toggleTaskCompletion(id));
  };

  const handleSelectTask = (id) => {
    dispatch(selectTask(id));
  };

  return (
    <div className="flex flex-col gap-1">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={handleToggleComplete}
          onSelectTask={handleSelectTask}
        />
      ))}
    </div>
  );
}
