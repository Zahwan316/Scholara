<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kbks', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('coordinator_name')->nullable();
            $table->string('color_tag', 20)->default('#7C6FF6');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kbks');
    }
};
