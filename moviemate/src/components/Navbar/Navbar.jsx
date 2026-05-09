import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import api from '../../api/axios';

import './Navbar.css';
import Fire from '../../assets/fire.png'
import Star from '../../assets/glowing-star.png'
import Party from '../../assets/partying-face.png'

const Navbar = () => {
    const [search, setSearch] = useState("");
      const [user, setUser] = useState(null);
    const navigate = useNavigate();

     useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search.trim() !== "") {
                navigate(`/search?q=${search}`);
            }
        }, 500);
        return () => clearTimeout(timer);
    },[search]);

     const handleLogout = async () => {
        await api.post('/logout');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return <nav className='navbar'>
        <h1>MovieMate</h1>
         <input
                type="text"
                placeholder="Search movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="navbar_search"
            />
        <div className='navbar_links'>
        <a href='#popular'>
            Popular{" "}
            <img src={Fire} alt='fire emoji' className='navbar_emoji' />
            </a>
            
        <a href='#top_rated'>
            Top Rated{" "}
            <img src={Star} alt='star emoji' className='navbar_emoji' />
            </a>

        <a href='#upcoming'>
            Upcoming{" "} 
            <img src={Party} alt='party face emoji' className='navbar_emoji' />
            </a>
            {user ? (
    <div className="navbar_user">
        <span className="navbar_username">👤 {user.name}</span>
        <span className="navbar_plan">({user.plan})</span>

        {user.role === 'super_admin' && (
            <Link to="/superadmin" className="navbar_admin">Super Admin</Link>
        )}
        
        {user.role === 'admin'  && (
            <Link to="/admin" className="navbar_admin">Dashboard</Link>
        )}
        <button onClick={handleLogout} className="navbar_logout">Déconnexion</button>
    </div>
) : (
    <Link to="/login" className="navbar_login">Se connecter</Link>
)}
        </div>

    </nav>
};

export default Navbar;