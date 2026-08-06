<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    
    public function up(): void
    {
        Schema::create('countries', function (Blueprint $table) {
            $table->id();
            $table->string('countryCode', 5)->unique();
            $table->string('name');
            $table->string('phone_code')->nullable();
            $table->unsignedBigInteger('region_id');
            $table->timestamps();

            // Uncomment if regions table exists
            // $table->foreign('region_id')
            //       ->references('id')
            //       ->on('regions')
            //       ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('countries');
    }
};