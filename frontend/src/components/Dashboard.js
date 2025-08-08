import {  useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import TaskForm from "./TaskForm";
import { createTask } from "../features/tasks/taskSlice"; // <-- import createTask


const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

    // Function to dispatch createTask action
  const handleCreateTask = (taskData) => {
    dispatch(createTask(taskData));
  };

  return (
    <div>
      <section className="heading" style={{ textAlign: 'center' }}>
        <h1>Welcome{user && user.name ? `, ${user.name}` : ""}!</h1>
      <p>Dashboard</p>
      </section>
      <TaskForm onSubmitTask={handleCreateTask}/>
    </div>
  );
}
export default Dashboard;
