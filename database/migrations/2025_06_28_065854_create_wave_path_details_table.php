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
        Schema::create('wave_path_details', function (Blueprint $table) {
            $table->id();
            $table->foreignId('wave_path_group_id')->constrained()->onDelete('cascade');
            $table->foreignId('registration_path_id')->constrained()->onDelete('cascade');
            $table->unsignedInteger('percentage')->default(0);
            $table->unsignedInteger('calculated_quota')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('wave_path_details');
    }
};
