import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Navbar from '../Navbar/Navbar';

const MovieListLaravel = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            setError('Vous devez être connecté pour voir les films.');
            setLoading(false);
            return;
        }

        api.get('/movies')
            .then(res => {
                setMovies(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError('Erreur lors du chargement des films.');
                setLoading(false);
            });
    }, []);

    if (loading) return <p style={{color:'white', padding:'20px'}}>Chargement...</p>;
    if (error) return <p style={{color:'red', padding:'20px'}}>{error}</p>;

    return (
        <div className='app'>
            <Navbar />
            <section className='movie_list'>
                <header className='align_center movie_list_header'>
                    <h2 className='align_center movie_list_heading'>
                        Mes Films 🎬
                    </h2>
                </header>
                <div className='movie_cards'>
                    {movies.map((movie) => (
                        <Link to={`/laravelmovie/${movie.id}`} key={movie.id} className='movie_card'>
                            <img
                                src={movie.poster_url}
                                alt={movie.title}
                                className='movie_poster'
                            />
                            <div className='movie_details'>
                                <h3 className='movie_details_heading'>{movie.title}</h3>
                                <p>{movie.genre}</p>
                                <p className='movie_description'>{movie.description.slice(0, 100)}...</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default MovieListLaravel;