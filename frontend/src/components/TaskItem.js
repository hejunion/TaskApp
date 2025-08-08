import "./TaskItem.css";

const TaskItem = ({ task }) => {
  return (
    <div className="card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <span>Status: {task.completed ? "Completed" : "Pending"}</span>
    </div>
  );
}
export default TaskItem;