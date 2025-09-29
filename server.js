const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/api/popular-movies', async (req, res) => {
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ message: 'API Key TMDb tidak ditemukan.' });
    }

    const tmdbUrl = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}&language=id-ID`;

    try {
        const response = await axios.get(tmdbUrl);
        
        const movies = response.data.results.map(movie => ({
            id: movie.id,
            title: movie.title,
            overview: movie.overview,
            posterUrl: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            rating: movie.vote_average.toFixed(1) // Ambil 1 angka di belakang koma
        }));
        
        res.json(movies);

    } catch (error) {
        console.error('Error fetching data from TMDb:', error.response ? error.response.data : error.message);
        res.status(500).json({ message: 'Gagal mengambil data dari TMDb.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});