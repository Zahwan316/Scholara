<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('kbks', function (Blueprint $table) {
            $table->string('study_program')->nullable()->after('name');
            $table->text('scope')->nullable()->after('description');
            $table->string('roadmap_image')->nullable()->after('scope');
        });
    }

    public function down(): void
    {
        Schema::table('kbks', function (Blueprint $table) {
            $table->dropColumn(['study_program', 'scope', 'roadmap_image']);
        });
    }
};
