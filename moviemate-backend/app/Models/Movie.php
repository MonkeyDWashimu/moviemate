<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Movie extends Model
{
     protected $fillable = [
        'title',
        'description',
        'genre',
        'poster_url',
        'required_plan',
    ];
}
