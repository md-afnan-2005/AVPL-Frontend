import { useState } from "react";
import axios from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";
import "../styles/form.css";

const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "user",
    });

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await axios.post("/register", form);
            navigate("/login");
        } catch (err) {
            if (err.response?.status === 400) {
                setError("User already exists or invalid data!");
            } else {
                setError("Registration failed. Try again.");
            }
        }
    };

    return (
        <div className="form-container">
            <h2>Register</h2>

            {error && <p className="error-box">{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>Name</label>
                <input
                    type="text"
                    required
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <label>Email</label>
                <input
                    type="email"
                    required
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <label>Password</label>
                <input
                    type="password"
                    required
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />

                <label>Role</label>
                <select
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>

                <button className="btn-primary">Register</button>
            </form>
        </div>
    );
};

export default Register;
