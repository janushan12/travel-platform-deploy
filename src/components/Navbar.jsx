import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };
    return (
        <nav style={styles.nav}>
            <Link to="/" style={styles.logo}>🌍 TravelXP</Link>
            <div style={styles.right}>
                {user ? (
                    <>
                        <span style={styles.welcome}>Hi {user.name}</span>
                        <Link to="/create" style={styles.btnPrimary}> + New Listing</Link>
                        <button onClick={handleLogout} style={styles.btnLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to='/login' style={styles.btnPrimary}>Login</Link>
                        <Link to='/register' style={styles.btnOutline}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1rem 2rem', background: '#1a1a2e', color: 'white',
        position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
    },
    logo: {
        color: 'white', textDecoration: 'none',
        fontSize: '1.4rem', fontWeight: 'bold'
    },
    right: {
        display: 'flex', alignItems: 'center', gap: '0.8rem'
    },
    welcome: {
        color: '#ccc', fontSize: '0.9rem'
    },
    btnPrimary: {
        background: '#e94560', color: 'white', padding: '0.4rem 1rem',
        borderRadius: '6px', textDecoration: 'none', border: 'none',
        cursor: 'pointer', fontSize: '0.9rem'
    },
    btnOutline: {
        background: 'transparent', color: 'white', padding: '0.4rem 1rem',
        borderRadius: '6px', border: '1px solid white', cursor: 'pointer',
        textDecoration: 'none', fontSize: '0.9rem'
    },
    btnLogout: {
        background: 'transparent', color: '#ff6b6b', padding: '0.4rem 1rem',
        borderRadius: '6px', border: '1px solid #ff6b6b', cursor: 'pointer',
        fontSize: '0.9rem'
    },
};