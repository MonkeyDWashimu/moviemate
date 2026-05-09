import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

const SuperAdminDashboard = () => {
    const [section, setSection] = useState('films');
    const [movies, setMovies] = useState([]);
    const [clients, setClients] = useState([]);
    const [admins, setAdmins] = useState([]);
    const [stats, setStats] = useState({});
    const [message, setMessage] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '' });
    const [form, setForm] = useState({ title: '', description: '', genre: '', poster_url: '', required_plan: 'basic' });
    const [editMovie, setEditMovie] = useState(null);
    const [showMovieForm, setShowMovieForm] = useState(false);
    const [planFilter, setPlanFilter] = useState('all');
    const [search, setSearch] = useState('');

    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => { fetchAll(); }, []);

    const fetchAll = () => {
        api.get('/movies').then(res => setMovies(res.data));
        api.get('/superadmin/clients').then(res => setClients(res.data));
        api.get('/superadmin/admins').then(res => setAdmins(res.data));
        api.get('/superadmin/stats').then(res => setStats(res.data));
    };

    const handleChangePlan = async (id, plan) => {
        await api.put(`/superadmin/clients/${id}/plan`, { plan });
        setMessage('✅ Plan modifié !');
        fetchAll();
    };

    const handleDeleteUser = async (id) => {
        if (window.confirm('Supprimer cet utilisateur ?')) {
            await api.delete(`/superadmin/clients/${id}`);
            setMessage('✅ Utilisateur supprimé !');
            fetchAll();
        }
    };

    const handleCreateAdmin = async () => {
        try {
            await api.post('/superadmin/admins', newAdmin);
            setMessage('✅ Admin créé !');
            setShowForm(false);
            setNewAdmin({ name: '', email: '', password: '' });
            fetchAll();
        } catch { setMessage('❌ Erreur.'); }
    };

    const handleRevokeAdmin = async (id) => {
        if (window.confirm('Révoquer cet admin ?')) {
            await api.put(`/superadmin/admins/${id}/revoke`);
            setMessage('✅ Admin révoqué !');
            fetchAll();
        }
    };

    const handleMovieSubmit = async () => {
        try {
            if (editMovie) {
                await api.put(`/admin/movies/${editMovie.id}`, form);
                setMessage('✅ Film modifié !');
            } else {
                await api.post('/admin/movies', form);
                setMessage('✅ Film ajouté !');
            }
            setShowMovieForm(false);
            setEditMovie(null);
            setForm({ title: '', description: '', genre: '', poster_url: '', required_plan: 'basic' });
            fetchAll();
        } catch { setMessage('❌ Erreur.'); }
    };

    const handleDeleteMovie = async (id) => {
        if (window.confirm('Supprimer ce film ?')) {
            await api.delete(`/admin/movies/${id}`);
            setMessage('✅ Film supprimé !');
            fetchAll();
        }
    };

    const planColor = { basic: '#cd7f32', silver: '#aaa', gold: '#ffd700' };
    const planEmoji = { basic: '🥉', silver: '🥈', gold: '🥇' };

    const filteredMovies = movies.filter(m => {
        const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
        const matchPlan = planFilter === 'all' || m.required_plan === planFilter;
        return matchSearch && matchPlan;
    });

    const sidebarItems = [
        { id: 'films', icon: '🎥', label: 'Films' },
        { id: 'clients', icon: '👥', label: 'Utilisateurs' },
        { id: 'admins', icon: '🛡️', label: 'Admins' },
        { id: 'stats', icon: '📊', label: 'Statistiques' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a', color: 'white', fontFamily: 'sans-serif' }}>

            {/* Sidebar */}
            <div style={{ width: '220px', background: '#111', borderRight: '1px solid #222', padding: '20px', flexShrink: 0 }}>
                <h2 style={{ color: '#e50914', fontWeight: 'bold', fontSize: '20px', marginBottom: '30px' }}>🎬 MOVIEMATE</h2>
                <p style={{ color: '#666', fontSize: '11px', marginBottom: '10px', letterSpacing: '2px' }}>SUPER ADMIN</p>
                {sidebarItems.map(item => (
                    <div key={item.id} onClick={() => setSection(item.id)}
                        style={{ display: 'flex', alignItems: 'center', gap: '10px', color: section === item.id ? 'white' : '#666', background: section === item.id ? '#222' : 'transparent', padding: '10px', borderRadius: '8px', marginBottom: '8px', cursor: 'pointer' }}>
                        {item.icon} {item.label}
                    </div>
                ))}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#666', textDecoration: 'none', padding: '10px', borderRadius: '8px', marginTop: '20px' }}>
                    🏠 Accueil
                </Link>
            </div>

            {/* Main */}
            <div style={{ flex: 1, padding: '30px' }}>

                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <div>
                        <h1 style={{ fontSize: '24px', fontWeight: 'bold', textTransform: 'uppercase' }}>
                            {section === 'films' && 'GESTION DES FILMS'}
                            {section === 'clients' && 'UTILISATEURS'}
                            {section === 'admins' && 'ADMINISTRATEURS'}
                            {section === 'stats' && 'STATISTIQUES'}
                        </h1>
                        <p style={{ color: '#666', fontSize: '13px' }}>
                            {section === 'films' && 'Ajoute, modifie et supprime les films du catalogue'}
                            {section === 'clients' && 'Gère les comptes clients et leurs abonnements'}
                            {section === 'admins' && 'Gère les comptes administrateurs'}
                            {section === 'stats' && 'Vue générale de la plateforme'}
                        </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        {section === 'films' && (
                            <button onClick={() => { setShowMovieForm(!showMovieForm); setEditMovie(null); }}
                                style={{ background: '#e50914', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                                + Nouveau film
                            </button>
                        )}
                        {section === 'admins' && (
                            <button onClick={() => setShowForm(!showForm)}
                                style={{ background: '#e50914', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                                + Nouvel admin
                            </button>
                        )}
                        <div style={{ background: '#e50914', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p style={{ fontWeight: 'bold', fontSize: '14px' }}>{user?.name}</p>
                            <p style={{ color: '#e50914', fontSize: '11px' }}>SUPER ADMIN</p>
                        </div>
                    </div>
                </div>

                {message && <p style={{ color: '#ffe400', marginBottom: '15px' }}>{message}</p>}

                {/* FILMS */}
                {section === 'films' && (
                    <div>
                        {showMovieForm && (
                            <div style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', padding: '20px', marginBottom: '25px' }}>
                                <h3 style={{ marginBottom: '15px', color: '#ffe400' }}>{editMovie ? '✏️ Modifier' : '➕ Ajouter un film'}</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    {['title', 'genre', 'poster_url', 'description'].map(field => (
                                        <input key={field} placeholder={field} value={form[field]}
                                            onChange={e => setForm({ ...form, [field]: e.target.value })}
                                            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white', gridColumn: field === 'description' ? 'span 2' : 'auto' }} />
                                    ))}
                                    <select value={form.required_plan} onChange={e => setForm({ ...form, required_plan: e.target.value })}
                                        style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white' }}>
                                        <option value='basic'>🥉 Basic</option>
                                        <option value='silver'>🥈 Silver</option>
                                        <option value='gold'>🥇 Gold</option>
                                    </select>
                                </div>
                                <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                    <button onClick={handleMovieSubmit} style={{ background: '#e50914', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                                        {editMovie ? 'Modifier' : 'Ajouter'}
                                    </button>
                                    <button onClick={() => setShowMovieForm(false)} style={{ background: '#333', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer' }}>
                                        Annuler
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Stats films */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginBottom: '25px' }}>
                            {[{ label: 'TOTAL', value: movies.length, color: 'white' },
                              { label: 'BASIC', value: movies.filter(m => m.required_plan === 'basic').length, color: '#cd7f32' },
                              { label: 'SILVER', value: movies.filter(m => m.required_plan === 'silver').length, color: '#aaa' },
                              { label: 'GOLD', value: movies.filter(m => m.required_plan === 'gold').length, color: '#ffd700' }
                            ].map(stat => (
                                <div key={stat.label} style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', padding: '20px' }}>
                                    <p style={{ color: '#666', fontSize: '11px', letterSpacing: '1px' }}>{stat.label}</p>
                                    <p style={{ color: stat.color, fontSize: '28px', fontWeight: 'bold' }}>{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                            <input placeholder='🔍 Rechercher...' value={search} onChange={e => setSearch(e.target.value)}
                                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#111', color: 'white', width: '250px' }} />
                            <select value={planFilter} onChange={e => setPlanFilter(e.target.value)}
                                style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#111', color: 'white' }}>
                                <option value='all'>Tous les plans</option>
                                <option value='basic'>🥉 Basic</option>
                                <option value='silver'>🥈 Silver</option>
                                <option value='gold'>🥇 Gold</option>
                            </select>
                        </div>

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
                                    {filteredMovies.map(movie => (
                                        <tr key={movie.id} style={{ borderBottom: '1px solid #1a1a1a' }}>
                                            <td style={{ padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <img src={movie.poster_url} alt={movie.title} style={{ width: '40px', height: '55px', objectFit: 'cover', borderRadius: '4px' }} />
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
                                                    <button onClick={() => { setEditMovie(movie); setForm({ title: movie.title, description: movie.description, genre: movie.genre, poster_url: movie.poster_url, required_plan: movie.required_plan }); setShowMovieForm(true); }}
                                                        style={{ background: '#333', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer' }}>✏️ Modifier</button>
                                                    <button onClick={() => handleDeleteMovie(movie.id)}
                                                        style={{ background: '#e50914', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer' }}>🗑️ Supprimer</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* CLIENTS */}
                {section === 'clients' && (
                    <div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginBottom: '25px' }}>
                            {[{ label: 'CLIENTS TOTAL', value: clients.length, color: 'white' },
                              { label: 'BASIC', value: clients.filter(c => c.plan === 'basic').length, color: '#cd7f32' },
                              { label: 'SILVER', value: clients.filter(c => c.plan === 'silver').length, color: '#aaa' },
                              { label: 'GOLD', value: clients.filter(c => c.plan === 'gold').length, color: '#ffd700' }
                            ].map(stat => (
                                <div key={stat.label} style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', padding: '20px' }}>
                                    <p style={{ color: '#666', fontSize: '11px', letterSpacing: '1px' }}>{stat.label}</p>
                                    <p style={{ color: stat.color, fontSize: '28px', fontWeight: 'bold' }}>{stat.value}</p>
                                </div>
                            ))}
                        </div>

                        <div style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: '#1a1a1a', borderBottom: '1px solid #222' }}>
                                        {['CLIENT', 'EMAIL', 'PLAN', 'INSCRIPTION', 'ACTIONS'].map(h => (
                                            <th key={h} style={{ padding: '12px 15px', textAlign: 'left', color: '#666', fontSize: '11px', letterSpacing: '1px' }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {clients.map(client => (
                                        <tr key={client.id} style={{ borderBottom: '1px solid #1a1a1a' }}>
                                            <td style={{ padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{ background: '#333', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px' }}>
                                                    {client.name.charAt(0).toUpperCase()}{client.name.split(' ')[1]?.charAt(0).toUpperCase()}
                                                </div>
                                                <span style={{ fontWeight: 'bold' }}>{client.name}</span>
                                            </td>
                                            <td style={{ padding: '12px 15px', color: '#aaa' }}>{client.email}</td>
                                            <td style={{ padding: '12px 15px' }}>
                                                <span style={{ background: '#1a1a1a', border: `1px solid ${planColor[client.plan]}`, color: planColor[client.plan], padding: '4px 10px', borderRadius: '20px', fontSize: '12px' }}>
                                                    {planEmoji[client.plan]} {client.plan?.toUpperCase()}
                                                </span>
                                            </td>
                                            <td style={{ padding: '12px 15px', color: '#aaa' }}>{client.created_at?.slice(0, 10)}</td>
                                            <td style={{ padding: '12px 15px' }}>
                                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                                    <select onChange={e => handleChangePlan(client.id, e.target.value)} defaultValue={client.plan}
                                                        style={{ padding: '5px', borderRadius: '5px', border: '1px solid #333', background: '#1a1a1a', color: 'white', fontSize: '12px' }}>
                                                        <option value='basic'>Basic</option>
                                                        <option value='silver'>Silver</option>
                                                        <option value='gold'>Gold</option>
                                                    </select>
                                                    <button onClick={() => handleDeleteUser(client.id)}
                                                        style={{ background: '#e50914', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer', fontSize: '12px' }}>
                                                        Supprimer
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ADMINS */}
                {section === 'admins' && (
                    <div>
                        {showForm && (
                            <div style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', padding: '20px', marginBottom: '25px' }}>
                                <h3 style={{ marginBottom: '15px', color: '#ffe400' }}>➕ Créer un admin</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                                    <input placeholder='Nom' value={newAdmin.name} onChange={e => setNewAdmin({ ...newAdmin, name: e.target.value })}
                                        style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white' }} />
                                    <input placeholder='Email' value={newAdmin.email} onChange={e => setNewAdmin({ ...newAdmin, email: e.target.value })}
                                        style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white' }} />
                                    <input placeholder='Mot de passe' type='password' value={newAdmin.password} onChange={e => setNewAdmin({ ...newAdmin, password: e.target.value })}
                                        style={{ padding: '10px', borderRadius: '6px', border: '1px solid #333', background: '#1a1a1a', color: 'white' }} />
                                </div>
                                <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                                    <button onClick={handleCreateAdmin} style={{ background: '#e50914', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                                        Créer
                                    </button>
                                    <button onClick={() => setShowForm(false)} style={{ background: '#333', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer' }}>
                                        Annuler
                                    </button>
                                </div>
                            </div>
                        )}

                        <div style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: '#1a1a1a', borderBottom: '1px solid #222' }}>
                                        {['ADMIN', 'EMAIL', 'RÔLE', 'CRÉÉ LE', 'ACTIONS'].map(h => (
                                            <th key={h} style={{ padding: '12px 15px', textAlign: 'left', color: '#666', fontSize: '11px', letterSpacing: '1px' }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {admins.map(admin => (
                                        <tr key={admin.id} style={{ borderBottom: '1px solid #1a1a1a' }}>
                                            <td style={{ padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <div style={{ background: '#333', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px' }}>
                                                    {admin.name.charAt(0).toUpperCase()}{admin.name.split(' ')[1]?.charAt(0).toUpperCase()}
                                                </div>
                                                <span style={{ fontWeight: 'bold' }}>{admin.name}</span>
                                            </td>
                                            <td style={{ padding: '12px 15px', color: '#aaa' }}>{admin.email}</td>
                                            <td style={{ padding: '12px 15px' }}>
                                                <span style={{ background: '#1a1a1a', border: '1px solid #ffe400', color: '#ffe400', padding: '4px 10px', borderRadius: '20px', fontSize: '12px' }}>
                                                    ADMIN
                                                </span>
                                            </td>
                                            <td style={{ padding: '12px 15px', color: '#aaa' }}>{admin.created_at?.slice(0, 10)}</td>
                                            <td style={{ padding: '12px 15px' }}>
                                                <button onClick={() => handleRevokeAdmin(admin.id)}
                                                    style={{ background: '#e50914', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer', fontSize: '12px' }}>
                                                    Révoquer
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* STATS */}
                {section === 'stats' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                        {[
                            { label: 'Total Utilisateurs', value: stats.total_users, color: 'white', icon: '👥' },
                            { label: 'Total Clients', value: stats.total_clients, color: '#ffe400', icon: '🎬' },
                            { label: 'Total Admins', value: stats.total_admins, color: '#e50914', icon: '🛡️' },
                            { label: 'Abonnés Basic', value: stats.basic, color: '#cd7f32', icon: '🥉' },
                            { label: 'Abonnés Silver', value: stats.silver, color: '#aaa', icon: '🥈' },
                            { label: 'Abonnés Gold', value: stats.gold, color: '#ffd700', icon: '🥇' },
                        ].map(stat => (
                            <div key={stat.label} style={{ background: '#111', border: '1px solid #222', borderRadius: '10px', padding: '30px', textAlign: 'center' }}>
                                <p style={{ fontSize: '40px', marginBottom: '10px' }}>{stat.icon}</p>
                                <p style={{ color: '#666', fontSize: '13px', marginBottom: '5px' }}>{stat.label}</p>
                                <p style={{ color: stat.color, fontSize: '40px', fontWeight: 'bold' }}>{stat.value}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SuperAdminDashboard;