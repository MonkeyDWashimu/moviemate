import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [plan, setPlan] = useState('basic');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/register', { name, email, password, plan });
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

             const role = response.data.user.role;
        if (role === 'super_admin') {
            navigate('/superadmin');
        } else if (role === 'admin') {
            navigate('/admin');
        } else {
            navigate('/client');
        }
            
    } catch (err) {
            setError('Erreur lors de l\'inscription');
    }
};

    return (
        <div className='app' style={{display:'flex', justifyContent:'center', alignItems:'center', minHeight:'100vh'}}>
            <div style={{background:'#1a1a1a', padding:'40px', borderRadius:'10px', width:'400px'}}>
                <h2 style={{color:'#ffe400', marginBottom:'20px'}}>Inscription</h2>
                {error && <p style={{color:'red'}}>{error}</p>}
                <input
                    type='text'
                    placeholder='Nom'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{width:'100%', padding:'10px', marginBottom:'15px', borderRadius:'5px', border:'none'}}
                />
                <input
                    type='email'
                    placeholder='Email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{width:'100%', padding:'10px', marginBottom:'15px', borderRadius:'5px', border:'none'}}
                />
                <input
                    type='password'
                    placeholder='Mot de passe'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{width:'100%', padding:'10px', marginBottom:'15px', borderRadius:'5px', border:'none'}}
                />
                <select
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    style={{width:'100%', padding:'10px', marginBottom:'15px', borderRadius:'5px', border:'none'}}
                >
                    <option value='basic'>🥉 Basic — 39 MAD/mois</option>
                    <option value='silver'>🥈 Silver — 79 MAD/mois</option>
                    <option value='gold'>🥇 Gold — 129 MAD/mois</option>
                </select>
                <button
                    onClick={handleSubmit}
                    style={{width:'100%', padding:'10px', background:'#ffe400', border:'none', borderRadius:'5px', fontWeight:'bold', cursor:'pointer'}}
                >
                    S'inscrire
                </button>
                <p style={{color:'white', marginTop:'15px'}}>
                    Déjà un compte ? <a href='/login' style={{color:'#ffe400'}}>Se connecter</a>
                </p>
            </div>
        </div>
    );
};

export default Register;