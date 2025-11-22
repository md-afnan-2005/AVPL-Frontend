import { useState } from "react";
import axios from "../api/axiosConfig";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/form.css";

const Login = () => {
    const { loginUser } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const res = await axios.post("/login", { email, password });

            loginUser(res.data.token, res.data.role);

            if (res.data.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/");
            }
        } catch (err) {
            setError("Invalid email or password!");
        }
    };

    return (
        <div className="form-container">
            <h2>Login</h2>

            {error && <p className="error-box">{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input type="email" onChange={(e) => setEmail(e.target.value)} />

                <label>Password</label>
                <input type="password" onChange={(e) => setPassword(e.target.value)} />

                <button className="btn-primary">Login</button>

                <p style={{ marginTop: "15px", textAlign: "center" }}>
                    Don't have an account?{" "}
                    <Link to="/register" style={{ color: "#2563eb", fontWeight: 600 }}>
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;
