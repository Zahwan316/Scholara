<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('lecturers', function (Blueprint $table) {
            $table->string('scopus_id', 40)->nullable()->after('sinta_id');
            $table->string('orcid', 60)->nullable()->after('scholar_id');
            $table->text('subjects')->nullable()->after('expertise');
            $table->string('study_programs')->nullable()->after('kbk_id');
        });
    }

    public function down(): void
    {
        Schema::table('lecturers', function (Blueprint $table) {
            $table->dropColumn(['scopus_id', 'orcid', 'subjects', 'study_programs']);
        });
    }
};
