import { useEffect, useState } from "react";
import axios from "../api/axiosConfig";
import useAuth from "../hooks/useAuth";
import { Link } from "react-router-dom";
import "../styles/layout.css";
import "../styles/tasks.css";

const Dashboard = () => {
    const { token, logoutUser } = useAuth();
    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {
        const res = await axios.get("/tasks", {
            headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(res.data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const deleteTask = async (id) => {
        await axios.delete(`/tasks/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        fetchTasks();
    };

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <h1 className="header-title">My Tasks</h1>
                <button className="btn-danger" onClick={logoutUser}>
                    Logout
                </button>
            </div>

            <Link to="/create" className="link-btn">
                + Create Task
            </Link>

            <div className="tasks-grid">
                {tasks.map((task) => (
                    <div className="task-card" key={task._id}>
                        <h3 className="task-title">{task.title}</h3>
                        <p className="task-desc">{task.description}</p>

                        <p><strong>Status:</strong> {task.status}</p>
                        <p><strong>Created By:</strong> {task.user?.name}</p>
                        <p><strong>Created At:</strong> {new Date(task.createdAt).toLocaleString()}</p>

                        <div className="flex space-x-3 mt-3">
                            <Link to={`/edit/${task._id}`} className="btn-edit">Edit</Link>

                            <button className="btn-danger" onClick={() => deleteTask(task._id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
