import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/login', { email, password });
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
        setError('Email ou mot de passe incorrect');
    }
};

    return (
        <div className='app' style={{display:'flex', justifyContent:'center', alignItems:'center', minHeight:'100vh'}}>
            <div style={{background:'#1a1a1a', padding:'40px', borderRadius:'10px', width:'400px'}}>
                <h2 style={{color:'#ffe400', marginBottom:'20px'}}>Connexion</h2>
                {error && <p style={{color:'red'}}>{error}</p>}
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
                <button
                    onClick={handleSubmit}
                    style={{width:'100%', padding:'10px', background:'#ffe400', border:'none', borderRadius:'5px', fontWeight:'bold', cursor:'pointer'}}
                >
                    Se connecter
                </button>
                <p style={{color:'white', marginTop:'15px'}}>
                    Pas de compte ? <a href='/register' style={{color:'#ffe400'}}>S'inscrire</a>
                </p>
            </div>
        </div>
    );
};

export default Login;