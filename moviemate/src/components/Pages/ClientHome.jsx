import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';
import useLists from '../../hooks/useLists';
import './Client.css';

const ClientHome = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const planLevel = { basic: 1, silver: 2, gold: 3 };
    const planColor = { basic: '#cd7f32', silver: '#aaa', gold: '#ffd700' };
    const planEmoji = { basic: '🥉', silver: '🥈', gold: '🥇' };
    const { toggleFavori, toggleWatchlist, toggleVu, isFavori, isWatchlist, isVu } = useLists();

    useEffect(() => {
        api.get('/movies/all')
            .then(res => { setMovies(res.data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const isAccessible = (movie) => planLevel[user?.plan] >= planLevel[movie.required_plan];

    const handleLogout = async () => {
        await api.post('/logout');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (loading) return <p style={{ color: 'white', padding: '20px' }}>Chargement...</p>;

    return (
        <div style={{ background: '#0a0a0a', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

            {/* Navbar */}
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', background: '#111', borderBottom: '1px solid #222' }}>
                <h1 style={{ color: '#e50914', fontWeight: 'bold', fontSize: '22px' }}>🎬 MOVIEMATE</h1>
                <div style={{ display: 'flex', gap: '30px' }}>
                    <span style={{ color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Accueil</span>
                    <Link to="/abonnements" style={{ color: '#aaa', textDecoration: 'none' }}>Abonnements</Link>
                    <Link to="/meslistes" style={{ color: '#aaa', textDecoration: 'none' }}>Mes listes</Link>
                    <Link to="/compte" style={{ color: '#aaa', textDecoration: 'none' }}>Mon compte</Link>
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

            {/* Films */}
            <div style={{ padding: '30px' }}>
                <h2 style={{ marginBottom: '20px', fontSize: '20px' }}>🎬 Catalogue de films</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '15px' }}>
                    {movies.map(movie => {
                        const accessible = isAccessible(movie);
                        return (
                            <div key={movie.id} style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', border: '2px solid #1a1a1a', background: '#111' }}>

                                {/* Badge plan */}
                                <div style={{ position: 'absolute', top: '8px', left: '8px', background: '#1a1a1a', border: `1px solid ${planColor[movie.required_plan]}`, color: planColor[movie.required_plan], padding: '2px 8px', borderRadius: '10px', fontSize: '10px', zIndex: 2 }}>
                                    {planEmoji[movie.required_plan]} {movie.required_plan.toUpperCase()}
                                </div>

                                {/* Boutons liste — seulement si accessible */}
                                {accessible && (
                                    <div style={{ position: 'absolute', top: '8px', right: '8px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 2 }}>
                                        <button onClick={() => toggleFavori(movie)}
                                            title="Favoris"
                                            style={{ background: isFavori(movie.id) ? '#e50914' : 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', fontSize: '14px' }}>
                                            ❤️
                                        </button>
                                        <button onClick={() => toggleWatchlist(movie)}
                                            title="À voir"
                                            style={{ background: isWatchlist(movie.id) ? '#ffe400' : 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', fontSize: '14px' }}>
                                            🔖
                                        </button>
                                        <button onClick={() => toggleVu(movie)}
                                            title="Vu"
                                            style={{ background: isVu(movie.id) ? '#21d07a' : 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', fontSize: '14px' }}>
                                            ✅
                                        </button>
                                    </div>
                                )}

                                {/* Poster */}
                                <div onClick={() => accessible ? navigate(`/laravelmovie/${movie.id}`) : navigate(`/bloque/${movie.id}`)}
                                    style={{ cursor: 'pointer' }}>
                                    <img src={movie.poster_url} alt={movie.title}
                                        style={{ width: '100%', height: '260px', objectFit: 'cover', filter: accessible ? 'none' : 'brightness(0.3)' }} />

                                    {!accessible && (
                                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', zIndex: 2 }}>
                                            <div style={{ fontSize: '30px' }}>🔒</div>
                                            <p style={{ color: planColor[movie.required_plan], fontSize: '11px', fontWeight: 'bold', marginTop: '5px' }}>
                                                {movie.required_plan.toUpperCase()} REQUIS
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Titre */}
                                <div style={{ padding: '10px' }}>
                                    <p style={{ fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>{movie.title}</p>
                                    <p style={{ color: '#666', fontSize: '11px' }}>{movie.genre}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ClientHome;