import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './MovieDetails.css';
import Navbar from '../../components/Navbar/Navbar';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=cffe5fe999990079a8490e82715f6231&language=en-US`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <p style={{color:'white', padding:'20px'}}>Chargement...</p>;

  const runtime = `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`;
  const genres = movie.genres.map(g => g.name).join(', ');
  const score = Math.round(movie.vote_average * 10);

  return (
    <div className='movie_details_page'>
        <Navbar />
      <div className='movie_backdrop' style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
      }}>
        <div className='movie_backdrop_overlay'>
          <div className='movie_details_content'>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className='movie_details_poster'
            />
            <div className='movie_details_info'>
              <h1 className='movie_details_title'>
                {movie.title} <span className='movie_year'>({movie.release_date?.slice(0, 4)})</span>
              </h1>
              <p className='movie_details_meta'>
                {movie.release_date} &bull; {genres} &bull; {runtime}
              </p>
              <div className='movie_details_score'>
                <div className='score_circle'>{score}%</div>
                <span>User Score</span>
              </div>
              <p className='movie_details_tagline'><em>{movie.tagline}</em></p>
              <h3>Overview</h3>
              <p className='movie_details_overview'>{movie.overview}</p>
            </div>
          </div>
        </div>
      </div>
      <Link to="/" className='back_button'>⬅ Retour</Link>
    </div>
  );
};

export default MovieDetails;