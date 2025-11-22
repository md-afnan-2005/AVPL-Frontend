import React from "react";
import { Link } from "react-router-dom";
import "../styles/tasks.css";

export default function TaskItem({ task, onDelete }) {
    return (
        <li className="task-card">
            <h3>{task.title}</h3>
            <p>{task.description}</p>

            <p className="status">Status: {task.status}</p>
            <p className="author">By: {task.createdBy?.name || "You"}</p>

            <div className="btn-row">
                <Link to={`/edit/${task._id}`}>
                    <button>Edit</button>
                </Link>
                <button onClick={() => onDelete(task._id)}>Delete</button>
            </div>
        </li>
    );
}
