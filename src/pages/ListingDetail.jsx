import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

export default function ListingDetail() {
    const { id } = useParams();
    const [listing, setListing] = useState(null);
    const { user, token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:5000/api/listings/${id}`).then(res => setListing(res.data));
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm('Delete this listing?')) return;
        await axios.delete(`http://localhost:5000/api/listings/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        navigate('/');
    };

    if (!listing) return <p style={{ textAlign: 'center', padding: '2rem' }}>Loading...</p>;

    const isOwner = user?.id === listing.creator?._id;

    return (
        <div style={styles.container}>
            <img src={listing.imageUrl} alt={listing.title} style={styles.img} />
            <h1>{listing.title}</h1>
            <p style={styles.location}>📍 {listing.location}</p>
            <p style={styles.desc}>{listing.description}</p>
            {listing.price && <p style={styles.price}>💰 ${listing.price}</p>}
            <p style={styles.creator}>👤 Posted by {listing.creator?.name}</p>
            {isOwner && (
                <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                    <button style={styles.editBtn} onClick={() => navigate(`/edit/${id}`)}>Edit</button>
                    <button style={styles.deleteBtn} onClick={handleDelete}>Delete</button>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: { maxWidth: '700px', margin: '2rem auto', padding: '1rem' },
    img: { width: '100%', height: '350px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1.5rem' },
    location: { color: '#666', fontSize: '1.1rem' },
    desc: { fontSize: '1rem', lineHeight: '1.7', color: '#333' },
    price: { fontSize: '1.2rem', fontWeight: 'bold', color: '#e94560' },
    creator: { color: '#888', marginTop: '1rem' },
    editBtn: { background: '#1a1a2e', color: 'white', padding: '0.5rem 1.2rem', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    deleteBtn: { background: '#e94560', color: 'white', padding: '0.5rem 1.2rem', border: 'none', borderRadius: '6px', cursor: 'pointer' },
};