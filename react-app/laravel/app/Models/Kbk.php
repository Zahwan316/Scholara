<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Kbk extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'study_program',
        'description',
        'scope',
        'roadmap_image',
        'coordinator_name',
        'color_tag',
    ];

    public function lecturers(): HasMany
    {
        return $this->hasMany(Lecturer::class);
    }
}
