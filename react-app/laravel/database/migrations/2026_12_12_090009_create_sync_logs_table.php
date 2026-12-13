<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sync_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lecturer_id')->nullable()->constrained('lecturers')->nullOnDelete();
            $table->string('lecturer_name');
            $table->enum('source', ['sinta', 'scholar', 'both'])->default('both');
            $table->enum('status', ['success', 'error'])->default('success')->index();
            $table->text('message')->nullable();
            $table->unsignedSmallInteger('publications_added')->default(0);
            $table->unsignedSmallInteger('publications_updated')->default(0);
            $table->string('triggered_by')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sync_logs');
    }
};
