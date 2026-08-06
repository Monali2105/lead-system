<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PropertyType extends Model
{
    use HasFactory;

    protected $table = 'property_type';

    protected $fillable = [
        'name',
    ];

    public function categories()
    {
        return $this->hasMany(PropertyCategory::class, 'property_type_id');
    }
}