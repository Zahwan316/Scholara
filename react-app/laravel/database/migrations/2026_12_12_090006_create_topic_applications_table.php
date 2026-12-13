<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('topic_applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('topic_id')->constrained('thesis_topics')->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('users')->cascadeOnDelete();
            $table->text('proposal_summary');
            $table->enum('status', ['menunggu', 'disetujui', 'revisi', 'ditolak'])->default('menunggu')->index();
            $table->text('lecturer_note')->nullable();
            $table->timestamps();
            $table->unique(['topic_id', 'student_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('topic_applications');
    }
};
