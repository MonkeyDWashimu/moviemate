import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import './Client.css';

const MonCompte = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const planColor = { basic: '#cd7f32', silver: '#c0c0c0', gold: '#ffd700' };
    const planEmoji = { basic: '🥉', silver: '🥈', gold: '🥇' };
    const planPrice = { basic: 39, silver: 79, gold: 129 };

    const handleUpdate = async () => {
        try {
            const data = { name, email };
            if (password) data.password = password;
            const res = await api.put('/client/profile', data);
            const updatedUser = { ...user, name: res.data.name, email: res.data.email };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setMessage('✅ Profil mis à jour !');
        } catch {
            setMessage('❌ Erreur lors de la mise à jour.');
        }
    };

    const handleLogout = async () => {
        await api.post('/logout');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div style={{ background: '#0a0a0a', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

            {/* Navbar */}
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', background: '#111', borderBottom: '1px solid #222' }}>
                <h1 style={{ color: '#e50914', fontWeight: 'bold', fontSize: '22px' }}>🎬 MOVIEMATE</h1>
                <div style={{ display: 'flex', gap: '30px' }}>
                    <span onClick={() => navigate('/client')} style={{ color: '#aaa', cursor: 'pointer' }}>Accueil</span>
                    <span onClick={() => navigate('/abonnements')} style={{ color: '#aaa', cursor: 'pointer' }}>Abonnements</span>
                    <span style={{ color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Mon compte</span>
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
                </div>
            </nav>

            <div style={{ padding: '40px 30px', maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '28px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '30px' }}>
                    MON COMPTE
                </h1>

                {/* Infos abonnement */}
                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '12px', padding: '25px', marginBottom: '25px' }}>
                    <h3 style={{ color: '#aaa', fontSize: '12px', letterSpacing: '2px', marginBottom: '15px' }}>MON ABONNEMENT</h3>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <span style={{ fontSize: '35px' }}>{planEmoji[user?.plan]}</span>
                            <div>
                                <p style={{ color: planColor[user?.plan], fontSize: '22px', fontWeight: 'bold' }}>{user?.plan?.toUpperCase()}</p>
                                <p style={{ color: '#aaa', fontSize: '13px' }}>{planPrice[user?.plan]} MAD / mois</p>
                            </div>
                        </div>
                        <button onClick={() => navigate('/abonnements')}
                            style={{ background: '#e50914', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                            Changer de plan
                        </button>
                    </div>
                </div>

                {/* Infos personnelles */}
                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '12px', padding: '25px', marginBottom: '25px' }}>
                    <h3 style={{ color: '#aaa', fontSize: '12px', letterSpacing: '2px', marginBottom: '20px' }}>INFORMATIONS PERSONNELLES</h3>

                    {message && <p style={{ color: '#ffe400', marginBottom: '15px' }}>{message}</p>}

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <div>
                            <label style={{ color: '#666', fontSize: '12px', display: 'block', marginBottom: '5px' }}>NOM</label>
                            <input value={name} onChange={e => setName(e.target.value)}
                                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white' }} />
                        </div>
                        <div>
                            <label style={{ color: '#666', fontSize: '12px', display: 'block', marginBottom: '5px' }}>EMAIL</label>
                            <input value={email} onChange={e => setEmail(e.target.value)}
                                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white' }} />
                        </div>
                        <div style={{ gridColumn: 'span 2' }}>
                            <label style={{ color: '#666', fontSize: '12px', display: 'block', marginBottom: '5px' }}>NOUVEAU MOT DE PASSE</label>
                            <input type='password' placeholder='Laisser vide pour ne pas changer' value={password} onChange={e => setPassword(e.target.value)}
                                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white' }} />
                        </div>
                    </div>

                    <button onClick={handleUpdate}
                        style={{ marginTop: '20px', background: '#e50914', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                        Sauvegarder les modifications
                    </button>
                </div>

                {/* Déconnexion */}
                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '12px', padding: '25px' }}>
                    <h3 style={{ color: '#aaa', fontSize: '12px', letterSpacing: '2px', marginBottom: '15px' }}>SESSION</h3>
                    <button onClick={handleLogout}
                        style={{ background: 'transparent', color: '#e50914', border: '1px solid #e50914', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                        Se déconnecter
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MonCompte;