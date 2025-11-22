import { useState, useEffect } from "react";
import axios from "../api/axiosConfig";
import { useNavigate, useParams } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/form.css";

const EditTask = () => {
    const { id } = useParams();
    const { token } = useAuth();
    const navigate = useNavigate();

    const [task, setTask] = useState({
        title: "",
        description: "",
        status: "pending",
    });

    const loadTask = async () => {
        const res = await axios.get(`/tasks/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        setTask(res.data);
    };

    useEffect(() => {
        loadTask();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.put(
            `/tasks/${id}`,
            task,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        navigate("/");
    };

    return (
        <div className="form-container">
            <h2>Edit Task</h2>

            <form onSubmit={handleSubmit}>
                <label>Title</label>
                <input
                    type="text"
                    value={task.title}
                    onChange={(e) => setTask({ ...task, title: e.target.value })}
                />

                <label>Description</label>
                <textarea
                    rows="4"
                    value={task.description}
                    onChange={(e) => setTask({ ...task, description: e.target.value })}
                />

                <label>Status</label>
                <select
                    value={task.status}
                    onChange={(e) => setTask({ ...task, status: e.target.value })}
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In-Progress</option>
                    <option value="completed">Completed</option>
                </select>

                <button className="btn-primary">Update Task</button>
            </form>
        </div>
    );
};

export default EditTask;
