<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('properties', function (Blueprint $table) {
            $table->id('property_id');

            $table->string('property_name');
            $table->string('builder_name')->nullable();

            // Images
            $table->string('property_cover_image')->nullable();
            $table->json('property_image')->nullable(); // Multiple Images
            $table->string('property_pdf')->nullable();

            // Basic Details
            $table->string('location')->nullable();
            $table->text('address')->nullable();

            $table->json('localities')->nullable();
            $table->json('facilities')->nullable();

            $table->string('property_type')->nullable();
            $table->string('property_category')->nullable();
            $table->json('property_areas')->nullable();

            $table->longText('property_description')->nullable();

            $table->string('city')->nullable();
            $table->string('contact_number', 20)->nullable();
            $table->string('email')->nullable();

            $table->boolean('is_deleted')->default(false);
            $table->unsignedBigInteger('views')->default(0);

            // Additional Fields
            $table->string('land_type')->nullable();
            $table->string('rera')->nullable();
            $table->decimal('s_price', 15, 2)->nullable();

            $table->string('image')->nullable();
            $table->longText('property_details')->nullable();
            $table->string('boucher')->nullable();

            // SEO
            $table->string('slug')->nullable();
            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
            $table->text('meta_keywords')->nullable();
            $table->text('short_description')->nullable();

            // Property Details
            $table->integer('beds')->default(0);
            $table->integer('baths')->default(0);
            $table->integer('balconies')->default(0);
            $table->integer('parking')->default(0);

            $table->unsignedBigInteger('price_range_id')->nullable();
            $table->unsignedBigInteger('creator_id')->nullable();

            $table->boolean('is_active')->default(true);

            $table->string('area')->nullable();
            $table->string('builtup_area')->nullable();

            // Location
            $table->unsignedBigInteger('state_id')->nullable();
            $table->unsignedBigInteger('city_id')->nullable();
            $table->string('locality')->nullable();

            $table->decimal('latitude', 10, 8)->nullable();
            $table->decimal('longitude', 11, 8)->nullable();

            $table->json('nearby_locations')->nullable();

            // Status
            $table->boolean('property_status')->default(false);
            $table->boolean('is_featured')->default(false);

            $table->string('maps_url')->nullable();
            $table->json('schema_markup')->nullable();

            $table->string('commercial_adv')->nullable();

            $table->timestamps();

            // Optional Foreign Keys
            // $table->foreign('price_range_id')->references('range_id')->on('price_range')->nullOnDelete();
            // $table->foreign('creator_id')->references('id')->on('users')->nullOnDelete();
            // $table->foreign('state_id')->references('id')->on('states')->nullOnDelete();
            // $table->foreign('city_id')->references('id')->on('cities')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};