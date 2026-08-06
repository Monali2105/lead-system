<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Locality extends Model
{
        protected $fillable = [
        'city',
        'id',
    ];

    public function state()
    {
        return $this->belongsTo(State::class);
    }
}
