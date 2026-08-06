<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('company')->nullable();
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->text('address')->nullable();
            $table->string('industry')->nullable();
            $table->string('lead_source')->nullable();
            $table->sttring('other_source')->nullable();
            $table->string('campaign')->nullable();
            $table->string('interested_product')->nullable();
            $table->string('budget')->nullable();
            $table->enum('priority', ['low', 'medium', 'high'])->default('medium');
            $table->enum('status', ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost'])->default('new');
            $table->foreignId('assigned_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->dateTime('follow_up_date')->nullable();
            $table->json('tags')->nullable();
            $table->string('business_card_path')->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            $table->string('wp_mobile')->nullable();
            $table->foreignId('country')->nullable()->constrained('countries')->nullOnDelete();
            $table->foreignId('state')->nullable()->constrained('states')->nullOnDelete();
            $table->foreignId('city')->nullable()->constrained('cities')->nullOnDelete();
           

            $table->foreignId('property_type_id')
                ->nullable()
                ->constrained('property_type')
                ->nullOnDelete();

            $table->foreignId('property_category_id')
                ->nullable()
                ->constrained('property_category')
                ->nullOnDelete();

            $table->foreignId('property_area_id')
                ->nullable()
                ->constrained('property_areas')
                ->nullOnDelete();


            $table->json('area')->nullable();
            $table->text('preferred_location')->nullable();
            $table->string('time_period', 20)->nullable();
            $table->json('remark')->nullable();
            $table->string('site_visit')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};
