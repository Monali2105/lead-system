<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    protected $table = 'properties';

    protected $primaryKey = 'property_id';

    public $timestamps = true;

    protected $fillable = [

        // Basic Details
        'property_name',
        'builder_name',
        'location',
        'address',

        // Files
        'property_cover_image',
        'property_image',
        'property_pdf',

        // Property Details
        'property_type',
        'property_category',
        'property_areas',
        'property_description',

        // Location
        'city',
        'state_id',
        'city_id',
        'locality',
        'localities',

        // Contact
        'contact_number',
        'email',

        // Extra
        'land_type',
        'rera',
        's_price',

        // SEO
        'slug',
        'meta_title',
        'meta_description',
        'meta_keywords',
        'short_description',

        // Specifications
        'beds',
        'baths',
        'balconies',
        'parking',

        'price_range_id',
        'creator_id',

        'area',
        'builtup_area',

        // Map
        'latitude',
        'longitude',
        'maps_url',

        // Arrays
        'facilities',
        'nearby_locations',
        'schema_markup',

        // Status
        'property_status',
        'is_featured',
        'is_active',
        'is_deleted',

        'views',

        // Property Categories
        'is_premium',
        'is_new',
        'is_ready_to_move',
        'is_for_sale',
        'is_rented',
        'is_closed',

        // Commercial
        'commercial_adv',

        // Optional Old Columns
        'title',
        'image',
        'property_details',
        'boucher',
    ];

    protected $casts = [

        /*
        |--------------------------------------------------------------------------
        | JSON Columns
        |--------------------------------------------------------------------------
        */

        'property_image' => 'array',
        'localities' => 'array',
        'facilities' => 'array',
        'property_areas' => 'array',
        'nearby_locations' => 'array',
        'schema_markup' => 'array',

        /*
        |--------------------------------------------------------------------------
        | Boolean
        |--------------------------------------------------------------------------
        */

        'is_deleted' => 'boolean',
        'is_active' => 'boolean',
        'property_status' => 'boolean',
        'is_featured' => 'boolean',

        /*
        |--------------------------------------------------------------------------
        | Integer
        |--------------------------------------------------------------------------
        */

        'views' => 'integer',

        'beds' => 'integer',
        'baths' => 'integer',
        'balconies' => 'integer',
        'parking' => 'integer',

        'price_range_id' => 'integer',
        'creator_id' => 'integer',

        'state_id' => 'integer',
        'city_id' => 'integer',

        /*
        |--------------------------------------------------------------------------
        | Decimal
        |--------------------------------------------------------------------------
        */

        'latitude' => 'decimal:10',
        'longitude' => 'decimal:10',
    ];
}