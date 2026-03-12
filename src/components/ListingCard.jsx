import { Link } from "react-router-dom";

export default function ListingCard({ listing }) {
    if (!listing) return null;
    const timeAgo = (date) => {
        const diff = Math.floor((Date.now() - new Date(date)) / 60000);
        if (diff < 60) return `${diff} min ago`;
        if (diff < 1440) return `${Math.floor(diff / 60)} hours ago`;
        return `${Math.floor(diff / 1440)} days ago`;
    };

    return (
        <Link to={`/listing/${listing._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={styles.card}>
                <img src={listing.imageUrl} alt={listing.title} style={styles.img} />
                <div style={styles.body}>
                    <h3 style={styles.title}>{listing.title}</h3>
                    <p style={styles.location}>📍 {listing.location}</p>
                    <p style={styles.desc}>{listing.description?.slice(0, 100) ?? ''}...</p>
                    <div style={styles.footer}>
                        <span >👤 {listing.creator?.name ?? 'Unknown'}</span>
                        <span style={styles.time}>{timeAgo(listing.createdAt)}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

const styles = {
    card: { background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.1)', transition: 'transform 0.2s', cursor: 'pointer' },
    img: { width: '100%', height: '200px', objectFit: 'cover' },
    body: { padding: '1rem' },
    title: { margin: '0 0 0.3rem', fontSize: '1.1rem', fontWeight: 'bold' },
    location: { color: '#666', margin: '0 0 0.5rem', fontSize: '0.9rem' },
    desc: { color: '#444', fontSize: '0.9rem', margin: '0 0 1rem' },
    footer: { display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#888' },
    time: { fontStyle: 'italic' },
}