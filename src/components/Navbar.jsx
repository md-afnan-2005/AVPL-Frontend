import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/navbar.css";

export default function Navbar() {
    const { logoutUser, role } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className="nav">
            <h2 className="logo">Task Manager</h2>

            <div className="links">
                <Link to="/">Dashboard</Link>
                <Link to="/create">Create</Link>
                {role === "admin" && <Link to="/admin">Admin</Link>}

                <button
                    className="logout-btn"
                    onClick={() => {
                        logoutUser();
                        navigate("/login");
                    }}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}
