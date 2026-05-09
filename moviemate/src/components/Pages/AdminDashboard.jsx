import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Navbar from '../Navbar/Navbar';

const AdminDashboard = () => {
    const [movies, setMovies] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState('');
    const [planFilter, setPlanFilter] = useState('all');
    const [showForm, setShowForm] = useState(false);
    const [editMovie, setEditMovie] = useState(null);
    const [message, setMessage] = useState('');
    const [form, setForm] = useState({
        title: '', description: '', genre: '',
        poster_url: '', required_plan: 'basic'
    });

    useEffect(() => { fetchMovies(); }, []);

    useEffect(() => {
        let result = movies;
        if (search) result = result.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));
        if (planFilter !== 'all') result = result.filter(m => m.required_plan === planFilter);
        setFiltered(result);
    }, [search, planFilter, movies]);

    const fetchMovies = () => {
        api.get('/movies').then(res => {
            setMovies(res.data);
            setFiltered(res.data);
        });
    };

    const handleSubmit = async () => {
        try {
            if (editMovie) {
                await api.put(`/admin/movies/${editMovie.id}`, form);
                setMessage('✅ Film modifié !');
            } else {
                await api.post('/admin/movies', form);
                setMessage('✅ Film ajouté !');
            }
            setForm({ title: '', description: '', genre: '', poster_url: '', required_plan: 'basic' });
            setShowForm(false);
            setEditMovie(null);
            fetchMovies();
        } catch {
            setMessage('❌ Erreur.');
        }
    };

    const handleEdit = (movie) => {
        setEditMovie(movie);
        setForm({
            title: movie.title,
            description: movie.description,
            genre: movie.genre,
            poster_url: movie.poster_url,
            required_plan: movie.required_plan
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Supprimer ce film ?')) {
            await api.delete(`/admin/movies/${id}`);
            setMessage('✅ Film supprimé !');
            fetchMovies();
        }
    };

    const stats = {
        total: movies.length,
        basic: movies.filter(m => m.required_plan === 'basic').length,
        silver: movies.filter(m => m.required_plan === 'silver').length,
        gold: movies.filter(m => m.required_plan === 'gold').length,
    };

    const planColor = { basic: '#cd7f32', silver: '#aaa', gold: '#ffd700' };
    const planEmoji = { basic: '🥉', silver: '🥈', gold: '🥇' };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a', color: 'white', fontFamily: 'sans-serif' }}>
            
            {/* Sidebar */}
            <div style={{ width: '220px', background: '#111', borderRight: '1px solid #222', padding: '20px', flexShrink: 0 }}>
                <h2 style={{ color: '#e50914', fontWeight: 'bold', fontSize: '20px', marginBottom: '30px' }}>🎬 MOVIEMATE</h2>
                <p style={{ color: '#666', fontSize: '11px', marginBottom: '10px', letterSpacing: '2px' }}>ADMINISTRATION</p>
                <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white', textDecoration: 'none', background: '#222', padding: '10px', borderRadius: '8px', marginBottom: '8px' }}>
                    🎥 Films
                </Link>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#666', textDecoration: 'none', padding: '10px', borderRadius: '8px' }}>
                    🏠 Accueil
                </Link>
            </div>

            {/* Main */}
            <div style={{ flex: 1, padding: '30px' }}>

                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                    <div>
                        <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>GESTION DES FILMS</h1>
                        <p style={{ color: '#666', fontSize: '13px' }}>Ajoute, modifie et supprime les films du catalogue</p>
                    </div>
                    <button onClick={() => { setShowForm(!showForm); setEditMovie(null); setForm({ title: '', description: '', genre: '', poster_url: '', required_plan: 'basic' }); }}
                        style={{ background: '#e50914', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                        + Nouveau film
                    </button>
                </div>

                {/* Message */}
                {message && <p style={{ color: '#ffe400', marginBottom: '15px' }}>{message}</p>}

                {/* Formulaire */}
                {showForm && (
                    <div style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', padding: '20px', marginBottom: '25px' }}>
                        <h3 style={{ marginBottom: '15px', color: '#ffe400' }}>{editMovie ? '✏️ Modifier le film' : '➕ Ajouter un film'}</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            {['title', 'genre', 'poster_url', 'description'].map(field => (
                                <input key={field}
                                    placeholder={field === 'poster_url' ? 'URL Poster' : field.charAt(0).toUpperCase() + field.slice(1)}
                                    value={form[field]}
                                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                                    style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white', gridColumn: field === 'description' ? 'span 2' : 'auto' }}
                                />
                            ))}
                            <select value={form.required_plan} onChange={e => setForm({ ...form, required_plan: e.target.value })}
                                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white' }}>
                                <option value='basic'>🥉 Basic</option>
                                <option value='silver'>🥈 Silver</option>
                                <option value='gold'>🥇 Gold</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                            <button onClick={handleSubmit}
                                style={{ background: '#e50914', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                                {editMovie ? 'Modifier' : 'Ajouter'}
                            </button>
                            <button onClick={() => setShowForm(false)}
                                style={{ background: '#333', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer' }}>
                                Annuler
                            </button>
                        </div>
                    </div>
                )}

                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginBottom: '25px' }}>
                    {[
                        { label: 'TOTAL', value: stats.total, color: 'white' },
                        { label: 'BASIC', value: stats.basic, color: '#cd7f32' },
                        { label: 'SILVER', value: stats.silver, color: '#aaa' },
                        { label: 'GOLD', value: stats.gold, color: '#ffd700' },
                    ].map(stat => (
                        <div key={stat.label} style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', padding: '20px' }}>
                            <p style={{ color: '#666', fontSize: '11px', letterSpacing: '1px' }}>{stat.label}</p>
                            <p style={{ color: stat.color, fontSize: '28px', fontWeight: 'bold' }}>{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Filtres */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <input placeholder='🔍 Rechercher un film...'
                        value={search} onChange={e => setSearch(e.target.value)}
                        style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#111', color: 'white', width: '250px' }} />
                    <select value={planFilter} onChange={e => setPlanFilter(e.target.value)}
                        style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#111', color: 'white' }}>
                        <option value='all'>Tous les plans</option>
                        <option value='basic'>🥉 Basic</option>
                        <option value='silver'>🥈 Silver</option>
                        <option value='gold'>🥇 Gold</option>
                    </select>
                </div>

                {/* Tableau */}
                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#1a1a1a', borderBottom: '1px solid #222' }}>
                                {['FILM', 'GENRE', 'PLAN REQUIS', 'ACTIONS'].map(h => (
                                    <th key={h} style={{ padding: '12px 15px', textAlign: 'left', color: '#666', fontSize: '11px', letterSpacing: '1px' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(movie => (
                                <tr key={movie.id} style={{ borderBottom: '1px solid #1a1a1a' }}>
                                    <td style={{ padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <img src={movie.poster_url} alt={movie.title}
                                            style={{ width: '40px', height: '55px', objectFit: 'cover', borderRadius: '4px' }} />
                                        <span style={{ fontWeight: 'bold' }}>{movie.title}</span>
                                    </td>
                                    <td style={{ padding: '12px 15px', color: '#aaa' }}>{movie.genre}</td>
                                    <td style={{ padding: '12px 15px' }}>
                                        <span style={{ background: '#1a1a1a', border: `1px solid ${planColor[movie.required_plan]}`, color: planColor[movie.required_plan], padding: '4px 10px', borderRadius: '20px', fontSize: '12px' }}>
                                            {planEmoji[movie.required_plan]} {movie.required_plan.toUpperCase()}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 15px' }}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button onClick={() => handleEdit(movie)}
                                                style={{ background: '#333', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer' }}>
                                                ✏️ Modifier
                                            </button>
                                            <button onClick={() => handleDelete(movie.id)}
                                                style={{ background: '#e50914', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer' }}>
                                                🗑️ Supprimer
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;