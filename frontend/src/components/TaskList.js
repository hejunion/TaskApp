import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { getTasks, reset } from '../features/tasks/taskSlice'; // Adjust the import path as necessary
import TaskItem from "./TaskItem";

import "./HorizontalScroll"
import HorizontalScroll from "./HorizontalScroll";

import "./TaskItem.css";


const TaksList = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { tasks, isLoading, isError, message } = useSelector((state) => state.tasks);

    useEffect(() => {
        if (isError) {
            console.error(message);
        }
        dispatch(getTasks());
        return () => {
            dispatch(reset());
        }
        // dispatch(fetchTasks()); // Assuming you have an action to fetch tasks
    }, [ isError, message, navigate, dispatch]);

    return (
        <section className="content">
            <HorizontalScroll>
            <div className="card-list">
                { tasks.map ((task) => (
                    <TaskItem key={task._id} task={task} />
                ))}
            </div>
            </HorizontalScroll>
        </section>
        
    )
}  
export default TaksList;