import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';

const FilmBloque = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const planColor = { basic: '#cd7f32', silver: '#aaa', gold: '#ffd700' };
    const planEmoji = { basic: '🥉', silver: '🥈', gold: '🥇' };

    useEffect(() => {
        api.get(`/movies/all`).then(res => {
            const found = res.data.find(m => m.id === parseInt(id));
            setMovie(found);
        });
    }, [id]);

    if (!movie) return <p style={{ color: 'white', padding: '20px' }}>Chargement...</p>;

    return (
        <div style={{
            background: '#0a0a0a', minHeight: '100vh', color: 'white',
            fontFamily: 'sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundImage: `url(${movie.poster_url})`,
            backgroundSize: 'cover', backgroundPosition: 'center'
        }}>
            {/* Overlay */}
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)' }} />

            {/* Card */}
            <div style={{ position: 'relative', background: '#111', border: '1px solid #222', borderRadius: '15px', padding: '50px', textAlign: 'center', maxWidth: '500px', width: '90%' }}>
                
                <div style={{ background: '#1a1a1a', borderRadius: '50%', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', margin: '0 auto 20px' }}>
                    🔒
                </div>

                <h1 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Film réservé au plan{' '}
                    <span style={{ color: planColor[movie.required_plan] }}>
                        {movie.required_plan.toUpperCase()}
                    </span>
                </h1>

                <p style={{ color: '#aaa', marginBottom: '20px' }}>
                    « {movie.title} » nécessite un abonnement <strong style={{ color: planColor[movie.required_plan] }}>{movie.required_plan}</strong> ou supérieur.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
                    <span style={{ color: '#aaa', fontSize: '13px' }}>Ton plan actuel :</span>
                    <span style={{ background: '#1a1a1a', border: `1px solid ${planColor[user?.plan]}`, color: planColor[user?.plan], padding: '4px 12px', borderRadius: '20px', fontSize: '12px' }}>
                        {planEmoji[user?.plan]} {user?.plan?.toUpperCase()}
                    </span>
                </div>

                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                    <button onClick={() => navigate('/client')}
                        style={{ background: 'transparent', color: 'white', border: '1px solid #333', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                        ← Retour
                    </button>
                    <Link to="/abonnements"
                        style={{ background: '#e50914', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'none' }}>
                        ↑ Mettre à niveau
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FilmBloque;