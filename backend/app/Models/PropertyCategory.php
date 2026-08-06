<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PropertyCategory extends Model
{
    use HasFactory;

    protected $fillable = [
        'property_type_id',
        'name',
        'status',
    ];

 
    public function propertyType()
    {
        return $this->belongsTo(PropertyType::class, 'property_type_id');
    }

   
    public function areas()
    {
        return $this->hasMany(PropertyArea::class);
    }
}