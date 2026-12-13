<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ThesisTopic extends Model
{
    use HasFactory;

    protected $fillable = [
        'lecturer_id',
        'title',
        'description',
        'quota',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'quota' => 'integer',
        ];
    }

    public function lecturer(): BelongsTo
    {
        return $this->belongsTo(Lecturer::class);
    }

    public function applications(): HasMany
    {
        return $this->hasMany(TopicApplication::class, 'topic_id');
    }

    public function approvedApplications(): HasMany
    {
        return $this->applications()->where('status', 'disetujui');
    }
}
