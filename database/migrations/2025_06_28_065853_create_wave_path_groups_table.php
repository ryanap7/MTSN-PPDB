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
        Schema::create('wave_path_groups', function (Blueprint $table) {
            $table->id();
            $table->foreignId('registration_wave_id')->constrained()->onDelete('cascade');
            $table->string('group_name');
            $table->unsignedInteger('quota');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('wave_path_groups');
    }
};
