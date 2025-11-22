import { useState } from "react";
import axios from "../api/axiosConfig";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import "../styles/form.css";

const CreateTask = () => {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [task, setTask] = useState({
        title: "",
        description: "",
        status: "pending",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post("/tasks", task, {
            headers: { Authorization: `Bearer ${token}` },
        });
        navigate("/");
    };

    return (
        <div className="form-container">
            <h2>Create Task</h2>

            <form onSubmit={handleSubmit}>
                <label>Title</label>
                <input
                    type="text"
                    onChange={(e) => setTask({ ...task, title: e.target.value })}
                />

                <label>Description</label>
                <textarea
                    rows="4"
                    onChange={(e) => setTask({ ...task, description: e.target.value })}
                />

                <label>Status</label>
                <select
                    onChange={(e) => setTask({ ...task, status: e.target.value })}
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In-Progress</option>
                    <option value="completed">Completed</option>
                </select>

                <button className="btn-primary">Create</button>
            </form>
        </div>
    );
};

export default CreateTask;
