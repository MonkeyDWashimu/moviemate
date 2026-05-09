import React from 'react';
import { Link } from 'react-router-dom';
import "./MovieCard.css";
import Star from '../../assets/star.png'
const MovieCard = ({movie}) => {
    return (
        <Link to={`/moviedetails/${movie.id}`}
        target="_self"
         className='movie_card'>
            <img 
                src= {`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt='movie poster'
                className='movie_poster' 
                />

                <div className="movie_details">
                    <h3 className="movie_details_heading">{movie.original_title}</h3>
                    <div className="align_center movie_date_rate">
                        <p>{movie.release_date}</p>
                        <p className='align_center'>
                            {movie.vote_average}
                        <img src={Star} alt="rating icon" 
                        className="card_emoji"/></p>
                    </div>
                    <p className="movie_description">
                        {movie.overview.slice(0, 1000) + "..."}
                    </p>
                </div>
        </Link>
    );
};

export default MovieCard;