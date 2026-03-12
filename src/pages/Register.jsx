import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', form);
            login(res.data.user, res.data.token);
            navigate('/');
        } catch (err) {
            console.log(err);
            setError(err.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.box}>
                <h2>Create Account</h2>
                {error && <p style={styles.error}>{error}</p>}
                <input style={styles.input} placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                <input style={styles.input} placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                <input style={styles.input} placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
                <button style={styles.btn} onClick={handleSubmit}>Register</button>
                <p>Already have an account? <Link to="/login">Login</Link></p>
            </div>
        </div>
    );
}

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', background: '#f5f5f5' },
    box: { background: 'white', padding: '2rem', borderRadius: '12px', width: '100%', maxWidth: '400px', boxShadow: '0 2px 20px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', gap: '1rem' },
    input: { padding: '0.7rem', borderRadius: '6px', border: '1px solid #ddd', fontSize: '1rem' },
    btn: { background: '#e94560', color: 'white', padding: '0.8rem', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' },
    error: { color: 'red', margin: 0 },
}