import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function CreateListing() {
  const [form, setForm] = useState({ title:'', location:'', imageUrl:'', description:'', price:'' });
  const [error, setError] = useState('');
  const { token: contextToken, user } = useAuth();
  const token = contextToken || localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user]);

  const handleSubmit = async () => {
    try {
      const cleanToken = token.replace('Bearer ', '');
      await axios.post('http://localhost:5000/api/listings', form, {
        headers: { Authorization: `Bearer ${cleanToken}` }
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create listing');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>Create New Experience</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input style={styles.input} placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        <input style={styles.input} placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
        <input style={styles.input} placeholder="Image URL" value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} />
        <textarea style={styles.textarea} placeholder="Description" rows={4} value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        <input style={styles.input} placeholder="Price (optional)" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />

        {/* Buttons Row */}
        <div style={styles.btnRow}>
          <button style={styles.cancelBtn} onClick={() => navigate(-1)}>Cancel</button>
          <button style={styles.submitBtn} onClick={handleSubmit}>Publish Listing</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', padding:'2rem', background:'#f5f5f5', minHeight:'80vh' },
  box: { background:'white', padding:'2rem', borderRadius:'12px', width:'100%', maxWidth:'500px', boxShadow:'0 2px 20px rgba(0,0,0,0.1)', display:'flex', flexDirection:'column', gap:'1rem' },
  input: { padding:'0.7rem', borderRadius:'6px', border:'1px solid #ddd', fontSize:'1rem' },
  textarea: { padding:'0.7rem', borderRadius:'6px', border:'1px solid #ddd', fontSize:'1rem', resize:'vertical', fontFamily:'inherit' },
  btnRow: { display:'flex', gap:'1rem', marginTop:'0.5rem' },
  cancelBtn: { flex:1, padding:'0.8rem', borderRadius:'6px', border:'1px solid #ddd', background:'white', cursor:'pointer', fontSize:'1rem', color:'#444' },
  submitBtn: { flex:1, padding:'0.8rem', borderRadius:'6px', border:'none', background:'#e94560', color:'white', cursor:'pointer', fontSize:'1rem' },
  error: { color:'red', margin:0 },
};