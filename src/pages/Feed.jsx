import { useEffect, useState } from "react";
import axios from 'axios';
import ListingCard from '../components/ListingCard';

export default function Feed() {
    const [listings, setListings] = useState([]);
    const [search, setSearch] = useState('');

    const fetchListings = async (q = '') => {
        try {
            const res = await axios.get(`http://localhost:5000/api/listings?search=${q}`);
            const data = Array.isArray(res.data) ? res.data : res.data.listings ?? [];
            setListings(data);
        } catch (err) {
            console.error('Failed to fetch listings:', err);
            setListings([]);
        }
    };

    useEffect(() => {
        fetchListings();
    }, []);

    const handleSearch = (e) => {
        setSearch(e.target.value);
        fetchListings(e.target.value);
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>
                🌏 Discover Travel Experiences
            </h1>
            <input style={styles.search} placeholder="🔍 Search by title or location..." value={search} onChange={handleSearch} />
            <div style={styles.grid}>
                {listings
                    .filter(l => l && l._id)
                    .map(l => <ListingCard key={l._id} listing={l} />)
                }
            </div>
        </div>
    );
}

const styles = {
    container: { maxWidth: '1100px', margin: '0 auto', padding: '2rem' },
    heading: { textAlign: 'center', marginBottom: '1.5rem', fontSize: '2rem' },
    search: { display: 'block', width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', marginBottom: '2rem', boxSizing: 'border-box' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' },
};