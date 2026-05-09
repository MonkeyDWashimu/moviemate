import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useLists from '../../hooks/useLists';
import './Client.css';

const MesListes = () => {
    const [onglet, setOnglet] = useState('favoris');
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const { favoris, watchlist, vus } = useLists();
    const planColor = { basic: '#cd7f32', silver: '#aaa', gold: '#ffd700' };
    const planEmoji = { basic: '🥉', silver: '🥈', gold: '🥇' };

    const listes = {
        favoris: { label: '❤️ Favoris', data: favoris },
        watchlist: { label: '🔖 À voir', data: watchlist },
        vus: { label: '✅ Films vus', data: vus },
    };

    const currentData = listes[onglet].data;

    return (
        <div style={{ background: '#0a0a0a', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

            {/* Navbar */}
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', background: '#111', borderBottom: '1px solid #222' }}>
                <h1 style={{ color: '#e50914', fontWeight: 'bold', fontSize: '22px' }}>🎬 MOVIEMATE</h1>
                <div style={{ display: 'flex', gap: '30px' }}>
                    <span onClick={() => navigate('/client')} style={{ color: '#aaa', cursor: 'pointer' }}>Accueil</span>
                    <span onClick={() => navigate('/abonnements')} style={{ color: '#aaa', cursor: 'pointer' }}>Abonnements</span>
                    <span style={{ color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Mes listes</span>
                    <span onClick={() => navigate('/compte')} style={{ color: '#aaa', cursor: 'pointer' }}>Mon compte</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ background: '#e50914', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <p style={{ fontWeight: 'bold', fontSize: '13px' }}>{user?.name}</p>
                </div>
            </nav>

            <div style={{ padding: '30px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '25px', textTransform: 'uppercase', letterSpacing: '2px' }}>
                    MES LISTES
                </h1>

                {/* Onglets */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
                    {Object.entries(listes).map(([key, val]) => (
                        <button key={key} onClick={() => setOnglet(key)}
                            style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px',
                                background: onglet === key ? '#e50914' : '#1a1a1a', color: 'white' }}>
                            {val.label} ({val.data.length})
                        </button>
                    ))}
                </div>

                {/* Films */}
                {currentData.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
                        <p style={{ fontSize: '50px', marginBottom: '15px' }}>
                            {onglet === 'favoris' ? '❤️' : onglet === 'watchlist' ? '🔖' : '✅'}
                        </p>
                        <p style={{ fontSize: '18px' }}>Aucun film dans cette liste</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '15px' }}>
                        {currentData.map(movie => (
                            <div key={movie.id} onClick={() => navigate(`/laravelmovie/${movie.id}`)}
                                style={{ cursor: 'pointer', borderRadius: '8px', overflow: 'hidden', border: '2px solid #1a1a1a', background: '#111', position: 'relative' }}>
                                <div style={{ position: 'absolute', top: '8px', left: '8px', background: '#1a1a1a', border: `1px solid ${planColor[movie.required_plan]}`, color: planColor[movie.required_plan], padding: '2px 8px', borderRadius: '10px', fontSize: '10px', zIndex: 2 }}>
                                    {planEmoji[movie.required_plan]} {movie.required_plan.toUpperCase()}
                                </div>
                                <img src={movie.poster_url} alt={movie.title}
                                    style={{ width: '100%', height: '260px', objectFit: 'cover' }} />
                                <div style={{ padding: '10px' }}>
                                    <p style={{ fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>{movie.title}</p>
                                    <p style={{ color: '#666', fontSize: '11px' }}>{movie.genre}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MesListes;