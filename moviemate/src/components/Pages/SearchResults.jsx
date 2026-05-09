import React, { useEffect, useState } from "react";
import { useSearchParams } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import MovieCard from '../MovieList/MovieCard';
import '../MovieList/MovieList.css';

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

     useEffect(() => {
        if (query) {
            setLoading(true);
            fetch(`https://api.themoviedb.org/3/search/movie?api_key=cffe5fe999990079a8490e82715f6231&query=${query}&language=en-US`)
                .then(res => res.json())
                .then(data => {
                    setMovies(data.results);
                    setLoading(false);
                });
        }
    }, [query]);

    return (
        <div className='app'>
            <Navbar />
            <section className='movie_list'>
                <header className='align_center movie_list_header'>
                    <h2 className='align_center movie_list_heading'>
                        Résultats pour : "{query}"
                    </h2>
                </header>
                {loading ? (
                    <p style={{color: 'white', padding: '20px'}}>Chargement</p>
                  ) : movies.length === 0 ? (
                     <p style={{color: 'white', padding: '20px'}}>Aucun film trouvé.</p>
                 ) : (
                     <div className='movie_cards'>
                        {movies.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                 )}
            </section>
        </div>
    );
};

export default SearchResults;