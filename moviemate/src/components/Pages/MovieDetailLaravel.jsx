import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const MovieDetailLaravel = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const planColor = { basic: '#cd7f32', silver: '#c0c0c0', gold: '#ffd700' };
    const planEmoji = { basic: '🥉', silver: '🥈', gold: '🥇' };

    useEffect(() => {
        api.get(`/movies/${id}`)
            .then(res => setMovie(res.data))
            .catch((err) => {
                if (err.response?.status === 403) {
                    setError('Accès refusé — abonnement insuffisant.');
                } else {
                    setError('Erreur lors du chargement du film.');
                }
            });
    }, [id]);

    const handleLogout = async () => {
        await api.post('/logout');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div style={{ background: '#0a0a0a', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

            {/* Navbar Client */}
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', background: '#111', borderBottom: '1px solid #222' }}>
                <h1 style={{ color: '#e50914', fontWeight: 'bold', fontSize: '22px' }}>🎬 MOVIEMATE</h1>
                <div style={{ display: 'flex', gap: '30px' }}>
                    <span onClick={() => navigate('/client')} style={{ color: '#aaa', cursor: 'pointer' }}>Accueil</span>
                    <span onClick={() => navigate('/abonnements')} style={{ color: '#aaa', cursor: 'pointer' }}>Abonnements</span>
                    <span onClick={() => navigate('/compte')} style={{ color: '#aaa', cursor: 'pointer' }}>Mon compte</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ background: '#e50914', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p style={{ fontWeight: 'bold', fontSize: '13px' }}>{user?.name}</p>
                        <span style={{ background: '#1a1a1a', border: `1px solid ${planColor[user?.plan]}`, color: planColor[user?.plan], padding: '2px 8px', borderRadius: '10px', fontSize: '10px' }}>
                            {planEmoji[user?.plan]} {user?.plan?.toUpperCase()}
                        </span>
                    </div>
                    <button onClick={handleLogout}
                        style={{ background: 'transparent', color: '#e50914', border: '1px solid #e50914', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                        Déconnexion
                    </button>
                </div>
            </nav>

            {error ? (
                <div style={{ padding: '40px', textAlign: 'center' }}>
                    <p style={{ color: 'red', fontSize: '20px' }}>{error}</p>
                    <button onClick={() => navigate('/client')}
                        style={{ marginTop: '20px', background: '#e50914', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>
                        ← Retour
                    </button>
                </div>
            ) : !movie ? (
                <p style={{ color: 'white', padding: '20px' }}>Chargement...</p>
            ) : (
                <div style={{ padding: '40px', display: 'flex', gap: '40px', maxWidth: '1000px', margin: '0 auto' }}>
                    <img src={movie.poster_url} alt={movie.title}
                        style={{ width: '300px', borderRadius: '10px', flexShrink: 0 }} />
                    <div>
                        <h1 style={{ color: '#ffe400', marginBottom: '15px', fontSize: '32px' }}>{movie.title}</h1>
                        <p style={{ marginBottom: '10px', color: '#aaa' }}>🎭 {movie.genre}</p>
                        <p style={{ marginBottom: '20px', lineHeight: '1.6' }}>{movie.description}</p>
                        <button onClick={() => navigate('/client')}
                            style={{ background: '#e50914', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                            ← Retour aux films
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MovieDetailLaravel;