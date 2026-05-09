<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MovieSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         DB::table('movies')->truncate();
         
         DB::table('movies')->insert([
        
         [
                'title'         => 'The Dark Knight',
                'description'   => 'Batman fights the Joker in Gotham City.',
                'genre'         => 'Action',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
                'required_plan' => 'basic',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
            [
                'title'         => 'Forrest Gump',
                'description'   => 'The story of a man with a kind heart.',
                'genre'         => 'Drama',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
                'required_plan' => 'basic',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
            [
                'title'         => 'The Lion King',
                'description'   => 'A young lion prince flees his kingdom.',
                'genre'         => 'Animation',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/ou9b4UQ6BI0KjLRbp3lUNMna47w.jpg',
                'required_plan' => 'basic',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
            // 4 films Silver
            [
                'title'         => 'Inception',
                'description'   => 'A thief enters dreams to steal secrets.',
                'genre'         => 'Sci-Fi',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
                'required_plan' => 'silver',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
            [
                'title'         => 'Interstellar',
                'description'   => 'A team of explorers travel through a wormhole.',
                'genre'         => 'Sci-Fi',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
                'required_plan' => 'silver',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
            [
                'title'         => 'The Godfather',
                'description'   => 'The aging patriarch of an organized crime dynasty.',
                'genre'         => 'Crime',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLegHQr3gekL.jpg',
                'required_plan' => 'silver',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
            [
                'title'         => 'Pulp Fiction',
                'description'   => 'The lives of two mob hitmen intertwine.',
                'genre'         => 'Crime',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
                'required_plan' => 'silver',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
            // 3 films Gold
            [
                'title'         => 'Avengers: Endgame',
                'description'   => 'The Avengers assemble to reverse Thanos actions.',
                'genre'         => 'Action',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
                'required_plan' => 'gold',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
            [
                'title'         => 'Avatar',
                'description'   => 'A paraplegic marine on an alien planet.',
                'genre'         => 'Sci-Fi',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg',
                'required_plan' => 'gold',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
            [
                'title'         => 'Titanic',
                'description'   => 'A love story aboard the ill-fated ship.',
                'genre'         => 'Romance',
                'poster_url'    => 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
                'required_plan' => 'gold',
                'created_at'    => now(),
                'updated_at'    => now(),
            ],
        ]);
    }
}
