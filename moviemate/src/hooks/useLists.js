import { useState, useEffect } from 'react';

const useLists = () => {
    const [favoris, setFavoris] = useState(() => JSON.parse(localStorage.getItem('favoris')) || []);
    const [watchlist, setWatchlist] = useState(() => JSON.parse(localStorage.getItem('watchlist')) || []);
    const [vus, setVus] = useState(() => JSON.parse(localStorage.getItem('vus')) || []);

    useEffect(() => { localStorage.setItem('favoris', JSON.stringify(favoris)); }, [favoris]);
    useEffect(() => { localStorage.setItem('watchlist', JSON.stringify(watchlist)); }, [watchlist]);
    useEffect(() => { localStorage.setItem('vus', JSON.stringify(vus)); }, [vus]);

    const toggleFavori = (movie) => {
        setFavoris(prev => prev.find(m => m.id === movie.id)
            ? prev.filter(m => m.id !== movie.id)
            : [...prev, movie]);
    };

    const toggleWatchlist = (movie) => {
        setWatchlist(prev => prev.find(m => m.id === movie.id)
            ? prev.filter(m => m.id !== movie.id)
            : [...prev, movie]);
    };

    const toggleVu = (movie) => {
        setVus(prev => prev.find(m => m.id === movie.id)
            ? prev.filter(m => m.id !== movie.id)
            : [...prev, movie]);
    };

    const isFavori = (id) => favoris.some(m => m.id === id);
    const isWatchlist = (id) => watchlist.some(m => m.id === id);
    const isVu = (id) => vus.some(m => m.id === id);

    return { favoris, watchlist, vus, toggleFavori, toggleWatchlist, toggleVu, isFavori, isWatchlist, isVu };
};

export default useLists;