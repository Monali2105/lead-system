<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PriceRange extends Model
{
    protected $table = 'price_range';

    protected $primaryKey = 'range_id';

    public $timestamps = false;

    protected $fillable = [
        'from_price',
        'to_price',
    ];
}