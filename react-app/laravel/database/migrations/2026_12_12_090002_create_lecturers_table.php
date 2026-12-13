<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lecturers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->foreignId('kbk_id')->nullable()->constrained('kbks')->nullOnDelete();
            $table->string('nidn', 30)->unique();
            $table->string('title')->nullable();
            $table->string('functional_position')->default('Asisten Ahli');
            $table->text('education')->nullable();
            $table->text('bio')->nullable();
            $table->string('expertise')->nullable();
            $table->string('photo_url')->nullable();
            $table->string('sinta_id', 40)->nullable()->index();
            $table->string('scholar_id', 80)->nullable()->index();
            $table->decimal('sinta_score_overall', 7, 2)->default(0);
            $table->decimal('sinta_score_3yr', 7, 2)->default(0);
            $table->unsignedSmallInteger('h_index')->default(0);
            $table->unsignedInteger('total_citations')->default(0);
            $table->timestamp('last_synced_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('lecturers');
    }
};
