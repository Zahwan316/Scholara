<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('publications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lecturer_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->unsignedSmallInteger('year')->index();
            $table->string('venue');
            $table->unsignedInteger('citations')->default(0);
            $table->enum('source', ['sinta', 'scholar', 'manual'])->default('manual')->index();
            $table->text('link')->nullable();
            $table->unsignedTinyInteger('sinta_tier')->nullable();
            $table->boolean('is_scopus')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->string('external_id')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('publications');
    }
};
