import React, { useState } from "react";

const TaskForm = ({ onSubmitTask }) => {
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    completed: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTaskForm({
      ...taskForm,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (onSubmitTask) {
      onSubmitTask(taskForm);
    }
    // Optionally reset form
    setTaskForm({
      title: "",
      description: "",
      completed: false,
    });
  };

  return (
    <form onSubmit={onSubmit} className="form">
      <div className="form-group">
        <label>Title:</label>
        <input
          className="form-control"
          type="text"
          name="title"
          value={taskForm.title}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label>Description:</label>
        <textarea
          className="form-control"
          name="description"
          value={taskForm.description}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <button type="submit" className="btn btn-block">
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;