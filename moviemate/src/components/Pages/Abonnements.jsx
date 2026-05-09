import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import './Client.css';

const Abonnements = () => {
    const [showModal, setShowModal] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const planColor = { basic: '#cd7f32', silver: '#c0c0c0', gold: '#ffd700' };
    const planEmoji = { basic: '🥉', silver: '🥈', gold: '🥇' };
    const planPrice = { basic: 39, silver: 79, gold: 129 };

    const plans = [
        {
            id: 'basic', name: 'BASIC', price: 39, color: '#cd7f32',
            features: ['Films Basic uniquement', 'Qualité SD (480p)', '1 écran simultané', 'Annulable à tout moment']
        },
        {
            id: 'silver', name: 'SILVER', price: 79, color: '#c0c0c0',
            features: ['Films Basic + Silver', 'Qualité HD (1080p)', '2 écrans simultanés', 'Annulable à tout moment']
        },
        {
            id: 'gold', name: 'GOLD', price: 129, color: '#ffd700',
            features: ['Tous les films', 'Qualité 4K Ultra HD', '4 écrans simultanés', 'Annulable à tout moment']
        },
    ];

    const handleSelectPlan = (plan) => {
        if (plan.id === user?.plan) return;
        setSelectedPlan(plan);
        setShowModal(true);
    };

    const handleConfirm = async () => {
        try {
            await api.put(`/client/plan`, { plan: selectedPlan.id });
            const updatedUser = { ...user, plan: selectedPlan.id };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setShowModal(false);
            navigate('/client');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ background: '#0a0a0a', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif' }}>

            {/* Navbar */}
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', background: '#111', borderBottom: '1px solid #222' }}>
                <h1 style={{ color: '#e50914', fontWeight: 'bold', fontSize: '22px' }}>🎬 MOVIEMATE</h1>
                <div style={{ display: 'flex', gap: '30px' }}>
                    <span onClick={() => navigate('/client')} style={{ color: '#aaa', cursor: 'pointer' }}>Accueil</span>
                    <span style={{ color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>Abonnements</span>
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
                </div>
            </nav>

            {/* Contenu */}
            <div style={{ padding: '60px 30px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '40px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '15px' }}>
                    CHOISIS TON ABONNEMENT
                </h1>
                <p style={{ color: '#aaa', marginBottom: '50px', maxWidth: '500px', margin: '0 auto 50px' }}>
                    Plus tu montes en gamme, plus tu débloques de films, en meilleure qualité, sur plus d'écrans.
                </p>

                {/* Cards */}
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    {plans.map(plan => (
                        <div key={plan.id} style={{
                            background: '#111', border: `2px solid ${plan.id === user?.plan ? plan.color : '#222'}`,
                            borderRadius: '15px', padding: '30px', width: '280px', position: 'relative',
                            transition: 'border-color 0.3s'
                        }}>
                            {/* Badge sélectionné */}
                            {plan.id === user?.plan && (
                                <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: '#e50914', color: 'white', padding: '4px 15px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
                                    ✓ SÉLECTIONNÉ
                                </div>
                            )}

                            <div style={{ fontSize: '35px', marginBottom: '10px' }}>{planEmoji[plan.id]}</div>
                            <h2 style={{ color: plan.color, fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>{plan.name}</h2>
                            <div style={{ marginBottom: '20px' }}>
                                <span style={{ fontSize: '40px', fontWeight: 'bold' }}>{plan.price}</span>
                                <span style={{ color: '#aaa' }}> MAD / mois</span>
                            </div>

                            <div style={{ borderTop: '1px solid #222', paddingTop: '20px', marginBottom: '25px' }}>
                                {plan.features.map((f, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', textAlign: 'left' }}>
                                        <span style={{ color: '#e50914', fontWeight: 'bold' }}>✓</span>
                                        <span style={{ color: '#aaa', fontSize: '13px' }}>{f}</span>
                                    </div>
                                ))}
                            </div>

                            <button onClick={() => handleSelectPlan(plan)}
                                style={{
                                    width: '100%', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: plan.id === user?.plan ? 'default' : 'pointer',
                                    background: plan.id === user?.plan ? 'transparent' : '#e50914',
                                    color: 'white', border: plan.id === user?.plan ? '1px solid #333' : 'none'
                                }}>
                                {plan.id === user?.plan ? 'Plan actuel' : '↑ Mettre à niveau'}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal confirmation */}
            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div style={{ background: '#111', border: '1px solid #333', borderRadius: '15px', padding: '40px', maxWidth: '500px', width: '90%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h2 style={{ fontSize: '18px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                CONFIRMER LE CHANGEMENT DE PLAN
                            </h2>
                            <button onClick={() => setShowModal(false)} style={{ background: 'transparent', border: '1px solid #333', color: 'white', width: '30px', height: '30px', borderRadius: '50%', cursor: 'pointer' }}>×</button>
                        </div>

                        <p style={{ color: '#aaa', marginBottom: '25px', lineHeight: '1.6' }}>
                            Tu vas passer du plan{' '}
                            <span style={{ background: '#1a1a1a', border: `1px solid ${planColor[user?.plan]}`, color: planColor[user?.plan], padding: '2px 8px', borderRadius: '10px', fontSize: '12px' }}>
                                {planEmoji[user?.plan]} {user?.plan?.toUpperCase()}
                            </span>
                            {' '}au plan{' '}
                            <span style={{ background: '#1a1a1a', border: `1px solid ${planColor[selectedPlan?.id]}`, color: planColor[selectedPlan?.id], padding: '2px 8px', borderRadius: '10px', fontSize: '12px' }}>
                                {planEmoji[selectedPlan?.id]} {selectedPlan?.id?.toUpperCase()}
                            </span>
                            . Le changement est immédiat et le tarif sera prélevé à la prochaine échéance.
                        </p>

                        <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                            <button onClick={() => setShowModal(false)}
                                style={{ background: 'transparent', color: 'white', border: '1px solid #333', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                                Annuler
                            </button>
                            <button onClick={handleConfirm}
                                style={{ background: '#e50914', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                                Confirmer ({planPrice[selectedPlan?.id]} MAD/mois)
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Abonnements;