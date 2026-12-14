<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Lecturer extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'kbk_id',
        'study_programs',
        'nidn',
        'title',
        'functional_position',
        'education',
        'bio',
        'expertise',
        'subjects',
        'photo_url',
        'sinta_id',
        'scopus_id',
        'scholar_id',
        'orcid',
        'sinta_score_overall',
        'sinta_score_3yr',
        'h_index',
        'total_citations',
        'last_synced_at',
    ];

    protected function casts(): array
    {
        return [
            'sinta_score_overall' => 'float',
            'sinta_score_3yr' => 'float',
            'h_index' => 'integer',
            'total_citations' => 'integer',
            'last_synced_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function kbk(): BelongsTo
    {
        return $this->belongsTo(Kbk::class);
    }

    public function publications(): HasMany
    {
        return $this->hasMany(Publication::class);
    }

    public function researches(): HasMany
    {
        return $this->hasMany(Research::class);
    }

    public function thesisTopics(): HasMany
    {
        return $this->hasMany(ThesisTopic::class);
    }

    public function bookmarks(): HasMany
    {
        return $this->hasMany(LecturerBookmark::class);
    }

    public function displayName(): string
    {
        return trim(($this->title ? $this->title.' ' : '').$this->user->name);
    }
}
